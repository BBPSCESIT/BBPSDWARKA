import React, { useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import coCurricularBannerN from '../../../assets/images/coCurricularBannerN.webp';
import PhilosophyEngagement from './PhilosophyEngagement';
import PillarsExploration from './PillarsExploration';
import ActivitiesGlance from './ActivitiesGlance';
import ReadyStartJourney from './ReadyStartJourney';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
import { decode } from "html-entities";

const CoCurricularNewRoute = () => {
  const [pageData, setPageData] = useState(null);
      useEffect(() => {
              fetchCoCurricularData();
            }, []);
          
      const fetchCoCurricularData = async () => {     
        try {
              const res = await getAllData("co-curricular-activities");
              if (res?.data?.length) {
                setPageData(res.data[0]);
              }
                
            } catch (error) {
              console.error("co-curricular-activities data API Error:", error);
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
    <div className={'coCurricularNewPage ' + BeyondAcademicsStyle.coCurricularNewPage}>
       {/* Banner */}
        <section
          className={`innerBanner ${BeyondAcademicsStyle.coCurricularBanner} ${CommonStyle.innerBanner}`}
          style={{
            backgroundImage: `url(${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_co_cur})`,
          }}
        >
          <div className={CommonStyle.bannerContent}>
            <h1>{pageData?.title}</h1>

            {pageData?.field_banner_discription &&
              parse(pageData.field_banner_discription)}
          </div>
        </section>

        {/* Philosophy of Engagement */}
        <PhilosophyEngagement detail={pageData} />

        {/* Pillars of Exploration */}
        <PillarsExploration detail={pageData} />

        {/* Activities at a Glance */}
        <ActivitiesGlance detail={pageData} />

        {/* Ready to Start Journey */}
        <ReadyStartJourney  details={  pageData?.body
              ? parse(decode(decode(pageData.body)))
              : null}  data={pageData}/>
    </div>
    </>
    );
};
export default CoCurricularNewRoute;