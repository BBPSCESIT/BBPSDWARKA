import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner"; 
import MetaTags from '../../Common/MetaTag.jsx';
import CampusFacilities from './CampusFacilities';
import StateArtInfrastructure from './StateArtInfrastructure';
import InfrastructuralUpdates from './InfrastructuralUpdates';
import CreativePerforming from './CreativePerforming';
import GeneralFacilities from './GeneralFacilities';
import parse from "html-react-parser";
import constants from '../../../services/constants.js';
import { getAllData } from '../../../services/routes.services.js';

const CampusFacilitiesRoute = () => {

  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetchCampusFacilities();
  }, []);

  const fetchCampusFacilities = async () => {
    try {
      const res = await getAllData("campus-facilities");
      if (res?.data?.length > 0) {
        setPageData(res.data[0]);
      }
    } catch (error) {
      console.error("Campus Facilities API Error:", error);
    }
  };

  return (
     <> 
   <MetaTags
      title={pageData?.field_meta_title ?? pageData?.title}
      description={pageData?.field_meta_description ?? undefined}
      keywords={pageData?.field_meta_keywords ?? undefined}
      canonicalUrl={pageData?.field_canonical_url ?? undefined}
      ogType={pageData?.field_og_type ?? "website"}
      ogTitle={pageData?.field_og_title ?? pageData?.title}
      ogDescription={pageData?.field_og_description ?? undefined}
      ogUrl={pageData?.field_og_url ?? undefined}
      ogImage={
        pageData?.field_og_image_url
          ? `${constants.Image_BASE_URL}${pageData.field_og_image_url}`
          : undefined
      }
      schema={pageData?.field_og_scheema_code ?? undefined}
    />
    <div className={'leadershipGovernancePage ' + AboutStyle.leadershipGovernancePage}>

      {/* Banner */}
      <InnerPageBanner
        pageBannerImg={
    pageData?.field_upload_banner
      ? constants.Image_BASE_URL + pageData.field_upload_banner
      : ""
  }
  pageTitle={
    typeof pageData?.title === "string"
      ? parse(pageData.title)
      : ""
  }
      />

      {/* Campus & Facilities */}
      <CampusFacilities
        title={pageData?.title}
        subTitle={pageData?.field_sub_title_facilities}
        description={pageData?.body}
        images={pageData?.view}
      />

      {/* State of the Art Infrastructure */}
      <StateArtInfrastructure
        title={pageData?.field_title_for_state_of_the_art}
        subTitle={pageData?.field_sub_title_for_state_of_the}
        description={pageData?.field_description_for_state_of_t}
        items={pageData?.view_1}
        footerTitle={pageData?.field_title_for_the_infrastructu}
      />

      {/* Infrastructural Updates */}
      <InfrastructuralUpdates
        title={pageData?.field_title_for_infrastructural}
        subTitle={pageData?.field_sub_title_for_infrastructu}
        items={pageData?.view_2}
      />

      {/* Creative & Performing Arts */}
      <CreativePerforming
        title={pageData?.field_title_for_creative_perform}
        description={pageData?.field_details_studios}
        items={pageData?.view_3}
      />

      {/* General Facilities */}
      <GeneralFacilities
        title={pageData?.field_title_for_general_faciliti}
        description={pageData?.field_description_for_general_fa}
      />

    </div>
    </>
  );
};

export default CampusFacilitiesRoute;
