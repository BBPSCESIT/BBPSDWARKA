import React, { useState, useEffect } from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import InnerPageBanner from "../Common/InnerPageBanner";  
import MetaTags from '../Common/MetaTag.jsx';
import Container from 'react-bootstrap/Container';
import { getHomeData } from '../../services/routes.services.js';
import parse from "html-react-parser";
import constants from '../../services/constants.js';

const CelebratedAlumniRoute = () => {
  const [pageData, setPageData] = useState(null);
   const [alumniList, setAlumniList] = useState([]);

  useEffect(() => {
    fetchcelebratedalumniData();
  }, []);

   const fetchcelebratedalumniData = async () => {
    try {
      const res = await getHomeData("celebrated-alumni"); 
      if (res?.data?.length > 0) {
        setPageData(res.data[0]);
        setAlumniList(res.data[0].view || []);
      }
    } catch (error) {
      console.error("Error fetching testimonials:", error);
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
    <div className={'testimonialsPage  ' + HomeStyle.testimonialsPage}>
      <InnerPageBanner  pageBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_banner_image_alumni}
        pageTitle={pageData?.title || "Celebrated Alumni"}/>  
      <section className={'lightGrayBg testimonialsPageBlock ' + HomeStyle.testimonialsPageBlock + ' ' + CommonStyle.spaceTB}>
        <Container className={'containerBoxed'}>
            <div className={'text-center ' + CommonStyle.titleBlock}>
                <h2 className='textBlack'>{pageData?.title}</h2> 
            </div>
            <div className='row'>
                         {alumniList.map((item, index) => (
              <div className="col-lg-12" key={index}>
                <div className={HomeStyle.alumniElementMain}>
                  <div className={HomeStyle.alumniElement}>

                    <div className={HomeStyle.alumniContent}>
                      {parse(item.field_quote)}
                    </div>

                    <div className={HomeStyle.alumniBottom}>
                      <figure>
                        <img
                          src={constants.Image_BASE_URL + item.field_upload_image_alumni}
                          alt={item.field_name}
                          className="img-fluid"
                        />
                      </figure>

                      <div className={HomeStyle.alumniInfo}>
                        <span>{item.field_name}, </span>
                        <span className={HomeStyle.textGreen}>
                          {parse(item.field_details_alumni)}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}

              
            </div>
        </Container>    
      </section>
    </div>
    </>
    );
};
export default CelebratedAlumniRoute;