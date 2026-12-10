import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import assessmentPolicyBanner from '../../../assets/images/assessmentPolicyBanner.webp';
import FacultyExcellence from './FacultyExcellence.jsx';
import HighlyQualifiedGlobally from './HighlyQualifiedGlobally.jsx';
import AcademicExcellence from './AcademicExcellence.jsx';
import HolisticDevelopment from './HolisticDevelopment.jsx';
import StudentCentered from './StudentCentered.jsx';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
import { decode } from "html-entities";

const FacultyNewRoute = () => {
  const [pageData, setPageData] = useState(null);
      useEffect(() => {
              fetchfacultyData();
            }, []);
          
      const fetchfacultyData = async () => {     
        try {
              const res = await getAllData("faculty");
              if (res?.data?.length) {
                setPageData(res.data[0]);
              }
                
            } catch (error) {
              console.error("faculty data API Error:", error);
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
    <div className={'ourPhilosophyCarePage ' + ' ' + AcademicsStyle.ourPhilosophyCarePage}>
      <InnerPageBanner
         pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_faculi}`}
        pageTitle={pageData?.title }
      />
      <FacultyExcellence detail={pageData} />
      <HighlyQualifiedGlobally detail={pageData} />
      <AcademicExcellence detail={pageData} />
      <HolisticDevelopment detail={pageData}/>
      <StudentCentered detail={pageData}/>
    </div>
      </>
  );
};
export default FacultyNewRoute;