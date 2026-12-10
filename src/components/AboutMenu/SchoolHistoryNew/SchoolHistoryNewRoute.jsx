import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import assessmentPolicyBanner from '../../../assets/images/assessmentPolicyBanner.webp';
// import TheFoundation from './TheFoundation.jsx';
import TheFoundationImg from './TheFoundationImg.jsx';
import OurThrivingCommunity from './OurSportingDisciplines.jsx';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';

const SchoolHistoryNewRoute = () => { 
   const [pageData, setPageData] = useState(null);
       useEffect(() => {
               fetchPageData();
             }, []);
           
             const fetchPageData = async () => {     
               try {
                     const res = await getAllData("school-history-legacy");
                     if (res?.data?.length) {
                       setPageData(res.data[0]);
                     }
                        
                   } catch (error) {
                     console.error("School History & Legacy data API Error:", error);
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
    <div className={'schoolHistoryNewPage ' + AboutStyle.schoolHistoryNewPage}>
      <InnerPageBanner  pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_legacy}`} pageTitle={pageData?.title && parse(pageData.title)} /> 
      {/* <TheFoundation /> */}
      <TheFoundationImg  foundationtitle={pageData?.field_subtitle_history_legacy && parse(pageData.field_subtitle_history_legacy)} desc={pageData?.body && parse(pageData.body)} imgfoundation={`${constants.Image_BASE_URL}${pageData?.field_upload_image_for_second_se}`} journytitle={pageData?.field_title_for_second_section && parse(pageData.field_title_for_second_section)} />
      <OurThrivingCommunity title={pageData?.field_title_for_third_section && parse(pageData.field_title_for_third_section)} desc={pageData?.field_description_for_third_sect && parse(pageData.field_description_for_third_sect)} details={pageData?.view} />
    </div>
    </>
    );
};
export default SchoolHistoryNewRoute;