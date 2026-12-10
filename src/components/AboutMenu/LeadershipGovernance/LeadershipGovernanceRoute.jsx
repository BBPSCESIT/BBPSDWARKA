import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner"; 
import SmallBannerBlock from '../../Common/SmallBannerBlock';
import ChairmanMessage from './ChairmanMessage';
import MetaTags from '../../Common/MetaTag';
import { getAllData } from '../../../services/routes.services';
import constants from '../../../services/constants';
import parse from 'html-react-parser';
const LeadershipGovernanceRoute = () => { 
  const [leadershipData, setLeadershipData] = useState([]);
  const [pageData, setPageData] = useState(null);

    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await getAllData('leadership-governance');
          setLeadershipData(response?.data?.[0]);
          setPageData(response?.data?.[0]);
        } catch (error) {
          console.error("API Error:", error);
        }
      };
  
      fetchData();
    }, []);
    //console.log("Leadership Data:", leadershipData);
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
    <div className={'leadershipGovernancePage ' + AboutStyle.leadershipGovernancePage}>
      <InnerPageBanner pageBannerImg={constants.Image_BASE_URL+""+leadershipData?.field_upload_banner_image_about} pageTitle={leadershipData?.title} /> 
      {leadershipData?.view?.[0] && (
        <SmallBannerBlock
          smallBannerTitle={parse(String(leadershipData.view[0]?.field_title_about))}
          smallBannerImg={
            leadershipData.view[0]?.field_upload_image_about
              ? `${constants.Image_BASE_URL}${leadershipData.view[0].field_upload_image_about}`
              : ""
          }
          smallBannerDesc={
            leadershipData.view[0]?.field_description_about
              ? parse(String(leadershipData.view[0].field_description_about))
              : null
          }
        />
      )}

      <ChairmanMessage data={leadershipData?.view} />
      {/* <OurParivaar /> */}
    </div>
    </>
  );
};
export default LeadershipGovernanceRoute;