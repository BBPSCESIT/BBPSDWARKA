import React, { useState, useEffect } from "react";
import AdmissionStyle from "../../Style/AdmissionStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import InnerPageBanner from "../../Common/InnerPageBanner";
import Container from "react-bootstrap/Container";
import Accordion from "react-bootstrap/Accordion";
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import parse from "html-react-parser";
import MetaTags from "../../Common/MetaTag.jsx";

const FaqRoute = () => {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetchFaqData();
  }, []);

  const fetchFaqData = async () => {
    try {
      const res = await getAllData("faqs");
      if (res?.data?.length) {
        setPageData(res.data[0]);
      }
    } catch (error) {
      console.error("FAQ API Error:", error);
    }
  };

  // Extract banner image src from HTML
  const bannerImg =
    pageData?.field_upload_banner_image_faqs
      ?.match(/src="([^"]+)"/)?.[1] || "";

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
    <div className={`faqPage ${AdmissionStyle.faqPage}`}>
      <InnerPageBanner
        pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_faqs}`}
        pageTitle={pageData?.title }
      />

      <section
        className={`lightGrayBg uspBlock ${AdmissionStyle.uspBlock} ${CommonStyle.spaceTB}`}
      >
        <Container className="containerBoxed">
          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">
              {pageData?.title || "Frequently Asked Questions"}
            </h2>
          </div>
         <div className={`accordionBlock ${AdmissionStyle.accordionBlock}`}>

  {/* MAIN CATEGORY ACCORDION */}
  <Accordion defaultActiveKey="0" className="accordionCategory">

    {pageData?.view?.map((category, index) => (
      <Accordion.Item eventKey={String(index)} key={index}>
        <Accordion.Header>
          {parse(category.field_category_name)}
        </Accordion.Header>

        <Accordion.Body>

          {/* INNER FAQ ACCORDION */}
          <Accordion defaultActiveKey="0">

            {category?.view?.map((faq, i) => (
              <Accordion.Item eventKey={String(i)} key={i}>
                <Accordion.Header>
                  {parse(faq.field_title_faqs)}
                </Accordion.Header>

                <Accordion.Body>
                  {parse(faq.field_description_faqs)}
                </Accordion.Body>
              </Accordion.Item>
            ))}

          </Accordion>

        </Accordion.Body>
      </Accordion.Item>
    ))}

  </Accordion>
</div>

        </Container>
      </section>
    </div>
    </>
  );
};

export default FaqRoute;
