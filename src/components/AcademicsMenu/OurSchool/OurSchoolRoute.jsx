import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import academicsBanner from "../../../assets/images/academicsBanner.webp";
import SchoolTabs from './SchoolTabs';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const OurSchoolRoute = () => {
  const [pageData, setPageData] = useState(null); 

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const res = await getAllData("our-school-page");
        if (res?.data?.length > 0) {
          setPageData(res.data[0]);
        }
      } catch (error) {
        console.error("Our School API Error:", error);
      }
    };

    fetchPageData();
  }, []);

  if (!pageData) {
    return null;
  } 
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
    <div classNamme={'ourSchoolPage  ' + CommonStyle.ourSchoolPage}>
     <InnerPageBanner pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_our_sc}`} pageTitle={pageData?.title && parse(pageData.title)} /> 

      <SchoolTabs data={pageData?.view} />
    </div>
    </>
    );
};
export default OurSchoolRoute;