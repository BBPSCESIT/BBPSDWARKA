import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import assessmentPolicyBanner from '../../../assets/images/assessmentPolicyBanner.webp';
import RootedCompassion from './RootedCompassion.jsx';
import OurFacultyRole from './OurFacultyRole.jsx';
import ResilienceIntegrity from './ResilienceIntegrity.jsx';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const OurPhilosophyCareNewRoute = () => {
  const [pageData, setPageData] = useState(null);
        useEffect(() => {
                fetchAccreatiotionData();
              }, []);
            
              const fetchAccreatiotionData = async () => {     
                try {
                      const res = await getAllData("our-philosophy-of-care");
                      if (res?.data?.length) {
                        setPageData(res.data[0]);
                      }
                         
                    } catch (error) {
                      console.error("Our Philosophy of Care data API Error:", error);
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
         pageBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_banner_image_philos}
        pageTitle={pageData?.title && parse(pageData.title)}
      />
      <RootedCompassion roottitle={pageData?.field_subtitle_philosophy && parse(pageData.field_subtitle_philosophy)} rootdesc={pageData?.body && parse(pageData.body)} rootimg={constants.Image_BASE_URL+""+pageData?.field_upload_image_philosophy}/>
      <OurFacultyRole  facultytitle={pageData?.field_title_for_our_faculty_s_ro && parse(pageData.field_title_for_our_faculty_s_ro)} facultydesc={pageData?.field_description_philosophy && parse(pageData.field_description_philosophy)} faculttogether={pageData?.field_our_faculty_s_role_detail && parse(pageData.field_our_faculty_s_role_detail)} facultydeatils={pageData?.view} facultyimg={constants.Image_BASE_URL+""+pageData?.field_upload_image_for_our_facul} />
      <ResilienceIntegrity  resiliencetitle={pageData?.field_title_for_resilience_integ && parse(pageData.field_title_for_resilience_integ)} resiliencesubtitle={pageData?.field_subtitle_for_resilience_in && parse(pageData.field_subtitle_for_resilience_in)} resiliencedesc={pageData?.field_description_resilience && parse(pageData.field_description_resilience)} resiliencedeatils={pageData?.view_1} />
    </div>
     </> 
  );
};
export default OurPhilosophyCareNewRoute;