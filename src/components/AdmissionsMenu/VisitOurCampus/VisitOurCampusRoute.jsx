import React, { useState, useEffect } from 'react';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import visitOurCampusBanner from "../../../assets/images/visitOurCampusBanner.webp";
import VisitingScheduleTimings from './VisitingScheduleTimings';
import CampusAccess from './CampusAccess';
import MovementRestrictions from './MovementRestrictions';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';
import MetaTags from '../../Common/MetaTag.jsx';

const VisitOurCampusRoute = () => {
   const [pageData, setPageData] = useState(null);
    useEffect(() => {
            fetchvisitOurCampusData();
          }, []);
        
          const fetchvisitOurCampusData = async () => {     
            try {
                  const res = await getAllData("visit-our-campus");
                  if (res?.data?.length) {
                    setPageData(res.data[0]);
                  }
                     
                } catch (error) {
                  console.error("visit our campus data API Error:", error);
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
    <div className={'curriculumPage ' + AcademicsStyle.curriculumPage}>
      <InnerPageBanner  pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_rules}`} pageTitle={pageData?.title && parse(pageData.title)} /> 
      <VisitingScheduleTimings data={pageData?.view} subtitle={pageData?.field_sub_title_compus && parse(pageData.field_sub_title_compus)} /> 
      <CampusAccess data={pageData?.view} />
      <MovementRestrictions  data={pageData?.view} note={pageData?.field_note && parse(pageData.field_note)} />
    </div>
    </>
    );
};
export default VisitOurCampusRoute;