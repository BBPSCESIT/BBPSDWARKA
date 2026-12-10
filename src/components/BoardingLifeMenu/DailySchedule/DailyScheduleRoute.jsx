import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import boardingLifeBanner from "../../../assets/images/boardingLifeBanner.webp";
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import dailyScheduleBanner from "../../../assets/images/dailyScheduleBanner.jpg";
import DailyScheduleTabs from './DailyScheduleTabs';
import PastoralCare from './PastoralCare';
import pastoralCare from "../../../assets/images/pastoralCare.jpg";
import parse from "html-react-parser";
import constants from '../../../services/constants.js';
import { getAllData } from '../../../services/routes.services.js';
import MetaTags from '../../Common/MetaTag.jsx';

const DailyScheduleRoute = () => {
  
   const [pageData, setPageData] = useState(null);
  
    useEffect(() => {
      fetchDailySchedule();
    }, []);
  
    const fetchDailySchedule = async () => {
      try {
        const res = await getAllData("daily-schedule-pastoral-care");
        if (res?.data?.length > 0) {
          setPageData(res.data[0]);
        }
      } catch (error) {
        console.error("daily schedule pastoral care  API Error:", error);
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
    <div className={'dailySchedulePage ' + BoardingStyle.dailySchedulePage}>
      <InnerPageBanner
        pageBannerImg={pageData?.field_upload_banner_image_daily ? constants.Image_BASE_URL + pageData.field_upload_banner_image_daily : boardingLifeBanner }
  pageTitle={ typeof pageData?.title === "string"? parse(pageData.title) : ""} />  
      <SmallBannerBlock smallBannerTitle={ typeof pageData?.title === "string"? parse(pageData?.title) : 'Daily Schedule & Pastoral Care'} smallBannerImg={pageData?.field_upload_banner ? constants.Image_BASE_URL + pageData.field_upload_image_daily_schedul : dailyScheduleBanner } smallBannerDesc={ pageData?.field_daily_schedule_description} />
      <DailyScheduleTabs subTitle={ typeof pageData?.field_sub_title_daily_schedule === "string" && parse(pageData?.field_sub_title_daily_schedule) } subDescription= {pageData?.field_description_daily_schedule } tabData={pageData?.view}/>
      <PastoralCare subTitle={ typeof pageData?.field_title_for_pastoral_care === "string" && parse(pageData?.field_title_for_pastoral_care) } subDescription= {pageData?.field_description_for_pastoral_c } keyData={pageData?.view_1}  pageImg={pageData?.field_upload_image_for_pastoral ? constants.Image_BASE_URL + pageData.field_upload_image_for_pastoral : pastoralCare } keyFeature={pageData?.field_title_for_key_features_of}/>
    </div>
    </>
    );
};
export default DailyScheduleRoute;