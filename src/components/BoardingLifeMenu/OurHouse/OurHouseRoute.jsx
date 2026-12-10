import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import InnerPageBanner from "../../Common/InnerPageBanner";  
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import HouseSystem from './HouseSystem';
import HouseList from './HouseList';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
import MetaTags from '../../Common/MetaTag.jsx';  

const OurHouseRoute = () => {
  
    const [pageData, setPageData] = useState(null);
    useEffect(() => {
            fetchOurHouseData();
          }, []);
        
    const fetchOurHouseData = async () => {     
      try {
            const res = await getAllData("our-house");
            if (res?.data?.length) {
              setPageData(res.data[0]);
            }
              
          } catch (error) {
            console.error("our house data API Error:", error);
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
    <section className={'ourHousePage ' + BoardingStyle.ourHousePage}>
       <InnerPageBanner  pageBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_banner_image_house}
        pageTitle={pageData?.title && parse(pageData.title)}/>
      <SmallBannerBlock smallBannerTitle={pageData?.title && parse(pageData.title)} smallBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_image_house } smallBannerDesc={pageData?.body}/> 
      
      <HouseSystem oneview={pageData?.view} secondview={pageData?.view_1} thirdview={pageData?.view_2} forthView={pageData?.view_4}/>
      <HouseList lastview={pageData?.view_3}/>
    </section>
    </>
    );
};
export default OurHouseRoute;