import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import teachingLearningApproachBanner from '../../../assets/images/teachingLearningApproachBanner.webp';
import FacilitatorsMentors from './FacilitatorsMentors.jsx';
import OurCorePillars from './OurCorePillars.jsx';
import Readyjoin from './Readyjoin.jsx';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const TeachingLearningApproachNewRoute = () => {
  const [pageData, setPageData] = useState(null); 
  
    useEffect(() => {
      fetchPageData();
    }, []);

    const fetchPageData = async () => {
        try {
          const res = await getAllData("teaching-learning-approach");
          if (res?.data?.length > 0) {
            setPageData(res.data[0]);
          }
        } catch (error) {
          console.error("Teaching Learning  Approach API Error:", error);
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
    <div className={'teachingLearningApproachNewPage ' + ' ' + AcademicsStyle.teachingLearningApproachNewPage}>
      <InnerPageBanner
      pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_learni}`} pageTitle={pageData?.title && parse(pageData.title)}
        
      />
      <FacilitatorsMentors details={pageData || [] } />
      <OurCorePillars details={pageData?.view_1} pillartitle={pageData?.field_title_for_our_core_pillars && parse(pageData.field_title_for_our_core_pillars)} />
    <Readyjoin
  details={pageData?.body ? parse(pageData.body) : null} data={pageData} />

    </div>
     </> 
  );
};
export default TeachingLearningApproachNewRoute;