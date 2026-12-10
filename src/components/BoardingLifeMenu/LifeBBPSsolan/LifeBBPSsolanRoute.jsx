import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import WhyChoose from './WhyChoose';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
import MetaTags from '../../Common/MetaTag.jsx';

const LifeBBPSsolanRoute = () => {

  const [pageData, setPageData] = useState(null);
  useEffect(() => {
          fetchperfectCouncilData();
        }, []);
      
  const fetchperfectCouncilData = async () => {     
    try {
          const res = await getAllData("life-at-bbps-solan");
          if (res?.data?.length) {
            setPageData(res.data[0]);
          }
            
        } catch (error) {
          console.error("Board Results data API Error:", error);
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
    <div className={'lifeBBPSpage ' + BoardingStyle.lifeBBPSpage}>
       <InnerPageBanner  pageBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_banner_image_life}
        pageTitle={pageData?.title && parse(pageData.title)}/>
      <SmallBannerBlock smallBannerTitle={pageData?.title && parse(pageData.title)} smallBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_image_life } smallBannerDesc={pageData?.field_short_description_life}/> 
      <WhyChoose  title={pageData?.field_sub_title_life && parse(pageData.field_sub_title_life)} desc={pageData?.body && parse(pageData.body)} bgimage={constants.Image_BASE_URL+""+pageData?.field_bg_image}/>
    </div>
    </>
    );
};
export default LifeBBPSsolanRoute;