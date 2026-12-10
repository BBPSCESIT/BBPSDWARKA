import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import MetaTags from '../../Common/MetaTag.jsx';
import parse from 'html-react-parser';
import constants from '../../../services/constants';
import { getAllData } from '../../../services/routes.services'; 

const AcademicSupportRoute = () => {
  const[academicGuidanceData, setAcademicGuidanceData] = useState([]);
  const [pageData, setPageData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllData('academic-support-guidance');
        setAcademicGuidanceData(response?.data?.[0]);
        setPageData(response?.data?.[0]); 
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchData();
  }, []);
  if (!academicGuidanceData || academicGuidanceData.length === 0) {
    return null; 
  }
  //console.log(academicGuidanceData)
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
        pageBannerImg={constants.Image_BASE_URL+""+academicGuidanceData?.field_upload_banner_image_academ}
        pageTitle={parse(academicGuidanceData?.title)}
      />
      <SmallBannerBlock 
        smallBannerTitle={parse(academicGuidanceData?.title)}
        smallBannerImg={constants.Image_BASE_URL+""+academicGuidanceData?.field_upload_image_academic}
        smallBannerDesc={
          <>
            {parse(academicGuidanceData?.body)}
          </>
        }/> 
    </div>
    </>
    );
};
export default AcademicSupportRoute;