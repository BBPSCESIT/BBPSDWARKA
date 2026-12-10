import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner"; 
import SchoolGlanceList from './SchoolGlanceList';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';
import MetaTags from '../../Common/MetaTag.jsx';

const SchoolGlanceRoute = () => { 
const [pageData, setPageData] = useState(null);
useEffect(() => {
        fetchSchoolData();
      }, []);
    
      const fetchSchoolData = async () => {     
        try {
              const res = await getAllData("school-at-a-glance");
              if (res?.data?.length) {
  
              setPageData(res.data[0]);
              }
  
              
            } catch (error) {
              console.error("Faculty data API Error:", error);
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
    <div className={'schoolGlancePage ' + AboutStyle.schoolGlancePage}>
      <InnerPageBanner  pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_glance}`} pageTitle={pageData?.title && parse(pageData.title)} /> 
      <SchoolGlanceList data={pageData?.view} title={pageData?.title && parse(pageData.title)} />
    </div>
    </>
  );
};
export default SchoolGlanceRoute;