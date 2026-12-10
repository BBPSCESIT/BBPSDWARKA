import React, { useState, useEffect } from 'react';
import ContactStyle from '../../Style/ContactStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import MetaTags from '../../Common/MetaTag';
import ParentLogin from './ParentLogin';
import { getAllData } from "../../../services/routes.services";
import constants from "../../../services/constants";
import parse from "html-react-parser";

const ParentEngagementRoute = () => {
    const [data, setData] = useState(null);
    const [pageData, setPageData] = useState(null);
      useEffect(() => {
        fetchParentsDetailsData();
      }, []);
    
      const fetchParentsDetailsData = async () => {
        try {
          const res = await getAllData("parent-login");
          setData(res?.data?.[0]);
            if (res?.data?.length) {
              setPageData(res.data[0]);
            } 
        } catch (err) {
          console.error(err);
        }
      };
      if (!data) return null;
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
    <div className={'contactPage ' + ContactStyle.contactPage}>
        <InnerPageBanner pageBannerImg={constants.Image_BASE_URL + data.field_upload_banner_image_parent}  pageTitle={parse(data.title)} />
        <ParentLogin subtitle={data.field_sub_title_parent_login} details={data.body} mapdata={data.field_map_parent_login}/>
    </div>
    </>
    );
};
export default ParentEngagementRoute;