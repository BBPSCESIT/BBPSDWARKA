import React ,{ useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../Style/BeyondAcademicsStyle.module.css';
import InnerPageBanner from "../Common/InnerPageBanner";  
import SmallBannerBlock from '../Common/SmallBannerBlock';
import MetaTags from '../Common/MetaTag.jsx';
import GreatOutdoors from './GreatOutdoors';
import CelebrationList from './CelebrationList';
import { getAllData } from '../../services/routes.services.js';
import parse from "html-react-parser";
import constants from '../../services/constants.js';

const ActivityCenterRoute = () => {
   const [pageData, setPageData] = useState(null);
    
  
    useEffect(() => {
      fetchActivityCenterData();
    }, []);
  
     const fetchActivityCenterData = async () => {
      try {
        const res = await getAllData("activity-center"); 
        if (res?.data?.length > 0) {
          setPageData(res.data[0]);
         
        }
      } catch (error) {
        console.error("Error fetching activity center data:", error);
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
    <div className={'coCurricularPage ' + BeyondAcademicsStyle.coCurricularPage}>
        <InnerPageBanner pageBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_banner_image_activi}
        pageTitle={pageData?.title || "Activity Center"} />  
        <SmallBannerBlock
        smallBannerTitle={pageData?.field_title_activity}
        smallBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_image_activity}
        smallBannerDesc={pageData?.body}/>
        <GreatOutdoors title={pageData?.field_title_for_the_great_outdoo} description={pageData?.field_description_for_the_great} outdoorImage={constants.Image_BASE_URL+""+pageData?.field_upload_image_for_the_great}/>
        <CelebrationList data={pageData?.view}  />
    </div>
    </>
    );
};
export default ActivityCenterRoute;