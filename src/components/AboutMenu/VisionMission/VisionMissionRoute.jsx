import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import MetaTags from '../../Common/MetaTag.jsx';
import VisionMission from './VisionMission.jsx';
import OurCoreValues from './OurCoreValues';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';

const VisionMissionRoute = () => {
  const [pageData, setPageData] = useState(null);
  useEffect(() => {
          fetchVissionMissionData();
        }, []);
      
        const fetchVissionMissionData = async () => {     
          try {
                const res = await getAllData("vision-mission");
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
    <div className={'visionMissionPage ' + AboutStyle.visionMissionPage}>
      <InnerPageBanner pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_mi_vi}`} pageTitle={pageData?.title && parse(pageData.title)}/> 
      <VisionMission title={pageData?.title && parse(pageData.title)} titledata={pageData?.view_1} data={pageData?.view} />
      <OurCoreValues coretitle={pageData?.field_title_for_our_core_values && parse(pageData.field_title_for_our_core_values)} coredata={pageData?.field_description_our_core_value} coreimage={`${constants.Image_BASE_URL}${pageData?.field_upload_image_for_our_core}`} />
    </div>
    </>
    );
};
export default VisionMissionRoute;