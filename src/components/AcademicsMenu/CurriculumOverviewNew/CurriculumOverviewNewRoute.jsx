import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import assessmentPolicyBanner from '../../../assets/images/assessmentPolicyBanner.webp';
import AcademicPhilosophy from './AcademicPhilosophy.jsx';
import EducationalFramework from './EducationalFramework.jsx';
import KeyAreasFocus from './KeyAreasFocus.jsx';
import JoinBBPS from './JoinBBPS.jsx'; 
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const CurriculumOverviewNewRoute = () => {
  const [pageData, setPageData] = useState(null); 
    
      useEffect(() => {
        fetchPageData();
      }, []);
  
      const fetchPageData = async () => {
          try {
            const res = await getAllData("curriculum-overview");
            if (res?.data?.length > 0) {
              setPageData(res.data[0]);
            }
          } catch (error) {
            console.error("Curriculum Overview API Error:", error);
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
    <div className={'assessmentPolicyNewPage ' + ' ' + AcademicsStyle.assessmentPolicyNewPage}>
      <InnerPageBanner
        pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_curric}`} pageTitle={pageData?.title && parse(pageData.title)}
      />
      <AcademicPhilosophy title={pageData?.field_sub_title_curriculum && parse(pageData.field_sub_title_curriculum)} desc={pageData?.field_short_description_curricul && parse(pageData.field_short_description_curricul)} imgbanner={constants.Image_BASE_URL+""+pageData?.field_upload_image_curriculum} url={pageData?.field_url_curriculum} />
      <EducationalFramework eductionatitle={pageData?.field_title_for_educational_fram && parse(pageData.field_title_for_educational_fram)} educationdesc={pageData?.field_description_for_educationa && parse(pageData.field_description_for_educationa)} detailsview={pageData?.view}  data={pageData?.field_educational_framework && parse(pageData.field_educational_framework)}/>
      <KeyAreasFocus keytitle={pageData?.field_title_for_key_areas_of_foc && parse(pageData.field_title_for_key_areas_of_foc)} keydesc={pageData?.field_description_for_key_areas && parse(pageData.field_description_for_key_areas)} keydetail={pageData?.view_1} />
      <JoinBBPS details={pageData?.body && parse(pageData.body)} />
    </div>
    </>
    );
};
export default CurriculumOverviewNewRoute;