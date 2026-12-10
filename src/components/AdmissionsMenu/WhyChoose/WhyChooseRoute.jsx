import React, { useState, useEffect } from 'react';
import AdmissionStyle from '../../Style/AdmissionStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import MetaTags from '../../Common/MetaTag.jsx';
import USP from './USP';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const WhyChooseRoute = () => {
     const [pageData, setPageData] = useState(null);
      useEffect(() => {
              fetchWhyChooseData();
            }, []);
          
      const fetchWhyChooseData = async () => {     
        try {
              const res = await getAllData("why-choose-our-boarding-school");
              if (res?.data?.length) {
                setPageData(res.data[0]);
              }
                
            } catch (error) {
              console.error("why-choose-our-boarding-school data API Error:", error);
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
    <div className={'whyChoosepage ' + AdmissionStyle.whyChoosepage}>
       <InnerPageBanner  pageBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_banner_image_wcobs}
        pageTitle={pageData?.title && parse(pageData.title)}/>
      <SmallBannerBlock smallBannerTitle={pageData?.title && parse(pageData.title)} smallBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_image_wcobs } smallBannerDesc={pageData?.body}/> 
     {pageData?.view?.length > 1 ? (
      <USP data={pageData?.view} title={pageData?.field_title_for_unique_selling_p && parse(pageData.field_title_for_unique_selling_p)} subtitle={pageData?.field_sub_title_for_unique_selli && parse(pageData.field_sub_title_for_unique_selli)}/>) : null}
    </div>
    </>
    );
};
export default WhyChooseRoute;