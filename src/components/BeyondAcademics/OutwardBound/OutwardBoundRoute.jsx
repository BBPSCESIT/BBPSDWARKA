import React, {useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import OutwardList from './OutwardList';
import { getAllData } from "../../../services/routes.services";
import constants from "../../../services/constants";
import parse from "html-react-parser";
import { use } from 'react';
import MetaTags from '../../Common/MetaTag';

const OutwardBoundRoute = () => {
      const [data, setData] = useState(null);
        const [pageData, setPageData] = useState(null);
          useEffect(() => {
            fetchSportsData();
          }, []);
        
          const fetchSportsData = async () => {
            try {
              const res = await getAllData("outward");
              setData(res?.data?.[0]);
              setPageData(res?.data?.[0]);
            } catch (err) {
              console.error(err);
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
    <div className={'outwardPage ' + BeyondAcademicsStyle.outwardPage}>
        <InnerPageBanner  pageBannerImg={constants.Image_BASE_URL + data?.field_upload_banner_image_outwor} pageTitle={parse(data?.title || "")}/>  
        
        <OutwardList details={data}/>
    </div>
    </>
    );
};
export default OutwardBoundRoute;