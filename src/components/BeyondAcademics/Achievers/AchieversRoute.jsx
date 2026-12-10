import React, { useState, useEffect } from 'react';
import AdmissionStyle from '../../Style/AdmissionStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import achieversBanner from '../../../assets/images/achieversBanner.webp';
import AcademicExcellence from './AcademicExcellenceNew.jsx';
import DistinctionRate from './DistinctionRate.jsx';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const AchieversRoute = () => {
   const [pageData, setPageData] = useState(null); 
        
          useEffect(() => {
            fetchPageData();
          }, []);
      
          const fetchPageData = async () => {
              try {
                const res = await getAllData("achievers");
                if (res?.data?.length > 0) {
                  setPageData(res.data[0]);
                }
              } catch (error) {
                console.error("achievers API Error:", error);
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
    <div className={'achieversRoutePage ' + AdmissionStyle.achieversRoutePage}>
     
      <section className={`innerBanner ${CommonStyle.innerBanner}`} style={{ backgroundImage: `url(${constants.Image_BASE_URL}${pageData?.field_upload_achievers})` }}>
          <div className={CommonStyle.bannerContent}>
              <h1>{pageData?.title && parse(pageData.title)}</h1>
             <p>{pageData?.field_text_on_banner && parse(pageData.field_text_on_banner)}</p>
          </div> 
      </section>
      <AcademicExcellence details={pageData} />
      <DistinctionRate details={pageData}/>
    </div>
    </>
    );
};
export default AchieversRoute;