import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import achieversBanner from '../../../assets/images/achieversBanner.webp';
import Interestedrecognised from './Interestedrecognised.jsx';
import TrustedAccreditedRecognised from './TrustedAccreditedRecognised.jsx';
import OurAffiliations from './OurAffiliations.jsx';
import RecognitionTimeline from './RecognitionTimeline.jsx';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';
const AccreditationAffiliationsNewRoute = () => {
   const [pageData, setPageData] = useState(null);
       useEffect(() => {
               fetchAccreatiotionData();
             }, []);
           
             const fetchAccreatiotionData = async () => {     
               try {
                     const res = await getAllData("accreditation-affiliations");
                     if (res?.data?.length) {
                       setPageData(res.data[0]);
                     }
                        
                   } catch (error) {
                     console.error("visit our campus data API Error:", error);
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
    <div className={'accreditationAffiliationsNewPage ' + AboutStyle.accreditationAffiliationsNewPage}>
     
      <section className={`innerBanner ${CommonStyle.innerBanner}`} style={{ backgroundImage: `url(${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_affili})` }}>
          <div className={CommonStyle.bannerContent}>
              <h1>
              {typeof pageData?.title === "string"
                ? parse(pageData.title)
                : pageData?.title || ""}
            </h1>

            <p>
              {typeof pageData?.field_banner_description === "string"
                ? parse(pageData.field_banner_description)
                : pageData?.field_banner_description || ""}
            </p>
          </div> 
      </section>
      <TrustedAccreditedRecognised data={pageData} />
      <OurAffiliations data={pageData} />
      <RecognitionTimeline  data={pageData} />
      <Interestedrecognised  data={pageData}/>
    </div>
    </>
    );
};
export default AccreditationAffiliationsNewRoute;