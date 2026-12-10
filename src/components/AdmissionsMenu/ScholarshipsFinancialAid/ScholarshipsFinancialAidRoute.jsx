import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import parse from "html-react-parser";

const ScholarshipsFinancialAidRoute = () => {
    const [pageData, setPageData] = useState(null);
    
      useEffect(() => {
        fetchScholarshipsFinancialAidData();
      }, []);
    
      const fetchScholarshipsFinancialAidData = async () => {
        try {
          const res = await getAllData("scholarships-financial-aid");
          if (res?.data?.length) {
            setPageData(res.data[0]);
          }
        } catch (error) {
          console.error("Scholarships and Financial Aid API Error:", error);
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
    <div className={'commonPage  ' + CommonStyle.commonPage}>
     <InnerPageBanner
        pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_finan}`}
        pageTitle={pageData?.title && parse(pageData.title)}
      />

      <SmallBannerBlock
        smallBannerTitle={pageData?.title && parse(pageData.title)}
        smallBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_image_financial_aid}`}
        smallBannerDesc={pageData?.body}
      />
    </div>
    </>
    );
};
export default ScholarshipsFinancialAidRoute;