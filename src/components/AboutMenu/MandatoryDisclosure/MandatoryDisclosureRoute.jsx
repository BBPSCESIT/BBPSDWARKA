import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner"; 
import MetaTags from '../../Common/MetaTag.jsx';
import MandatoryDisclosureList from './MandatoryDisclosureList';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';

const MandatoryDisclosureRoute = () => { 
  const [pageData, setPageData] = useState(null);
  useEffect(() => {
          fetchmandatoryDisclosureData();
        }, []);
      
        const fetchmandatoryDisclosureData = async () => {     
          try {
                const res = await getAllData("mandatory-public-disclosure");
                if (res?.data?.length) {
                  setPageData(res.data[0]);
                }
                   
              } catch (error) {
                console.error("Mandatory Disclosure data API Error:", error);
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
    <div className={'mandatoryDisclosurePage ' + AboutStyle.mandatoryDisclosurePage}>
      <InnerPageBanner pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_mandat}`} pageTitle={pageData?.title && parse(pageData.title)}/> 
      <MandatoryDisclosureList  title={pageData?.title && parse(pageData.title)} description={pageData?.body && parse(pageData.body)}/>
    </div>
    </>
  );
};
export default MandatoryDisclosureRoute;