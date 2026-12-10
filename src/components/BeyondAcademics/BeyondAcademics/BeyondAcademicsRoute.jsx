import React, { useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import coCurricularBanner from "../../../assets/images/coCurricularBanner.webp";
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import beyondSmallBanner from "../../../assets/images/beyondSmallBanner.jpg";
import CoCurricularActivities from './CoCurricularActivities';
import SportsOutward from './SportsOutward';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
import MetaTags from '../../Common/MetaTag.jsx';

const BeyondAcademicsRoute = () => {
  
   const [pageData, setPageData] = useState(null);
      
        useEffect(() => {
          fetchBeyondAcadmicData();
        }, []);
      
        const fetchBeyondAcadmicData = async () => {
          try {
            const res = await getAllData("beyond-academics");
            if (res?.data?.length > 0) {
              setPageData(res.data[0]);
            }
          } catch (error) {
            console.error("Beyond Academics  API Error:", error);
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
    <div className={'beyondAcademicPage ' + BeyondAcademicsStyle.beyondAcademicPage}>
        <InnerPageBanner  pageBannerImg={pageData?.field_upload_banner_image_beyond?`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_beyond}`:coCurricularBanner}
        pageTitle={pageData?.title} />  
        <SmallBannerBlock
        smallBannerTitle={pageData?.field_sub_title_beyond}
        smallBannerImg={pageData?.field_upload_image_beyond?`${constants.Image_BASE_URL}${pageData?.field_upload_image_beyond}`:beyondSmallBanner}
        smallBannerDesc={pageData?.body}
        />
        <CoCurricularActivities data={pageData?.view[0]}/>
        <SportsOutward sports={pageData?.view[1]} outward={pageData?.view[2]}/>
        </div>
        </>
    );
};
export default BeyondAcademicsRoute;