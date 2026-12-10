import React, { useState, useEffect } from 'react';
import AwardsStyle from '../Style/AwardsStyle.module.css';
import MetaTags from '../Common/MetaTag.jsx';
import InnerPageBanner from "../Common/InnerPageBanner";  
import awardsBanner from "../../assets/images/awardsBanner.webp"; 
import AwardsTabs from './AwardsTabs';
import { getAllData } from '../../services/routes.services.js';
import constants from '../../services/constants.js';
import parse from 'html-react-parser';

const AwardsRoute = () => {
   const [pageData, setPageData] = useState(null);
    
      useEffect(() => {
        fetchAwardsData();
      }, []);
    
      const fetchAwardsData = async () => {
        try {
          const res = await getAllData("awards-page");
          if (res?.data?.length > 0) {
            setPageData(res.data[0]);
          }
        } catch (error) {
          console.error("Awards Page API Error:", error);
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
    <div className={'awardsPage  ' + AwardsStyle.awardsPage}>
      <InnerPageBanner pageBannerImg={pageData?.field_upload_banner_image_awards? constants.Image_BASE_URL + pageData.field_upload_banner_image_awards: awardsBanner} pageTitle={typeof pageData?.title === "string" ? parse(pageData.title): ""}/>   
      <AwardsTabs data={pageData} pageBannerImg={pageData?.field_upload_banner_image_awards? constants.Image_BASE_URL + pageData.field_upload_banner_image_awards: awardsBanner} />
    </div>
    </>
    );
};
export default AwardsRoute;