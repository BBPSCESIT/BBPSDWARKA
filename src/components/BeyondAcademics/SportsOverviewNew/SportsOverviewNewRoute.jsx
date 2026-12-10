import React, { useState, useEffect } from 'react';
import BoardingLifeStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import sportsBanner from '../../../assets/images/sportsBanner.webp';
import Count from './Count.jsx';
import SportsInfrastructure from './SportsInfrastructure.jsx';
import OurSportingDisciplines from './OurSportingDisciplines.jsx';
import ContactSports from './ContactSports.jsx';
import MetaTags from '../../Common/MetaTag.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
import { decode } from "html-entities";


const SportsOverviewNewRoute = () => {
  
   const [pageData, setPageData] = useState(null);
      useEffect(() => {
              fetchSportsOverviewData();
            }, []);
          
      const fetchSportsOverviewData = async () => {     
        try {
              const res = await getAllData("sports-overview");
              if (res?.data?.length) {
                setPageData(res.data[0]);
              }
                
            } catch (error) {
              console.error("sports-overview data API Error:", error);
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
    <div className={'sportsNewPage ' + BoardingLifeStyle.sportsNewPage}>
     
      <InnerPageBanner
        pageBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_banner_image_sports}
        pageTitle={pageData?.title && parse(pageData.title)}
      />
      <Count contdata={pageData?.view_2} />
      <SportsInfrastructure sporttitle={pageData?.field_title_for_first_section_ov && parse(pageData.field_title_for_first_section_ov) }  sportdesc={pageData?.field_description_sports && parse(pageData.field_description_sports)} sportdetail={pageData?.view}/>
      <OurSportingDisciplines detail={pageData} />
      <ContactSports details={  pageData?.body
      ? parse(decode(decode(pageData.body)))
      : null} data={pageData}/>
    </div>
    </>
    );
};
export default SportsOverviewNewRoute;