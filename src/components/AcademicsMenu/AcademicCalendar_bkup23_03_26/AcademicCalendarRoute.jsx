import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import MetaTags from '../../Common/MetaTag.jsx';
import parse from 'html-react-parser';
import constants from '../../../services/constants';
import { getAllData } from '../../../services/routes.services'; 

const AcademicCalendarRoute = () => {
  const[academicCalendarData, setAcademicCalendarData] = useState([]);
  const [pageData, setPageData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllData('academic-calendar');
        setAcademicCalendarData(response?.data?.[0]);
        setPageData(response?.data?.[0]);
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchData();
  }, []);
  if (!academicCalendarData || academicCalendarData.length === 0) {
    return null; 
  }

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
   <div classNamme={'commonPage  ' + CommonStyle.commonPage}>
      <InnerPageBanner 
        pageBannerImg={constants.Image_BASE_URL+""+academicCalendarData?.field_upload_banner_image_calend}
        pageTitle={academicCalendarData?.title} 
      />
      <SmallBannerBlock 
        smallBannerTitle={academicCalendarData?.title} 
        smallBannerImg={constants.Image_BASE_URL+""+academicCalendarData?.field_upload_image_calendar}
        smallBannerDesc={
          <>
            {parse(academicCalendarData?.body)}
          </>
        }/> 
    </div>
    </>
    );
};
export default AcademicCalendarRoute;