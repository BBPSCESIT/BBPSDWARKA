import React, { useState, useEffect } from 'react';
import ContactStyle from '../../Style/ContactStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import contactBanner from "../../../assets/images/contactBanner.webp";
import ContactMapDetails from './ContactMapDetails';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import parse from "html-react-parser";

const ContactDetailsRoute = () => {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetchContactDetailsData();
  }, []);

  const fetchContactDetailsData = async () => {
    try {
      const res = await getAllData("contact-us");
      if (res?.data?.length) {
        setPageData(res.data[0]);
      }
    } catch (error) {
      console.error("Contact Details API Error:", error);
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
    <div className={'contactDetailsPage ' + ContactStyle.contactDetailsPage}>
        <InnerPageBanner pageBannerImg={pageData?.field_upload_banner_image_cont ? constants.Image_BASE_URL + pageData?.field_upload_banner_image_cont : contactBanner  } pageTitle={  typeof pageData?.title === "string"
    ? parse(pageData.title)
    : pageData?.title || ""} /> 
     
        <ContactMapDetails details={pageData?.view} mapdata={pageData?.field_map_contact}/>
    </div>
     </>
    );
};
export default ContactDetailsRoute;