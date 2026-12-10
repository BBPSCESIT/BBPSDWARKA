import React, { useState, useEffect } from 'react';
import FeaturedNewsStyle from '../Style/FeaturedNewsStyle.module.css';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import InnerPageBanner from "../Common/InnerPageBanner.jsx"; 
import Container from 'react-bootstrap/Container';
import { Link ,useParams } from 'react-router-dom'; 
import newsBanner from "../../assets/images/newsBanner.webp"; 
import newsBannerDetail from "../../assets/images/newsBannerDetail.webp";

import MetaTags from '../Common/MetaTag.jsx';
import { getAllData } from "../../services/routes.services.js";
import constants from "../../services/constants.js";    
import parse from "html-react-parser";

const FeaturedNewsEventsDetailRoute = () => { 
    const [pageData, setPageData] = useState([]);
    const { slug } = useParams();
    
     useEffect(() => {
        if (slug) {
            fetchNewsDetail();
        }
    }, [slug]);

     const fetchNewsDetail = async () => {
        try {
            const res = await getAllData(`featured-news-events-details/${slug}`); // 👈 dynamic API
          const mainData = res?.data?.[0];
      const detailData = mainData?.view?.[0];

      setPageData(res?.data[0]);
        } catch (err) {
            console.error(err);
        }
    };
    const formatDate = (dateString) => {
  const date = new Date(dateString);

  const day = date.getDate();
  const year = date.getFullYear();

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getOrdinal = (n) => {
    if (n > 3 && n < 21) return "th";
    switch (n % 10) {
      case 1: return "st";
      case 2: return "nd";
      case 3: return "rd";
      default: return "th";
    }
  };

  return `${day}${getOrdinal(day)} ${months[date.getMonth()]} ${year}`;
};
   if (!pageData) return <p>Loading...</p>;
  return (
    <div className={'newsPage  ' + FeaturedNewsStyle.newsPage}>
         <MetaTags
          title={pageData?.field_meta_title ?? pageData?.field_title_news}
          description={pageData?.field_meta_description ?? undefined}
          keywords={pageData?.field_meta_keywords ?? undefined}
          canonicalUrl={pageData?.field_canonical_url ?? undefined}
          ogType={pageData?.field_og_type ?? "website"}
          ogTitle={pageData?.field_og_title ?? pageData?.field_title_news}
          ogDescription={pageData?.field_og_description ?? undefined}
          ogUrl={pageData?.field_og_url ?? undefined}
          ogImage={
            pageData?.field_og_image_url
              ? `${constants.Image_BASE_URL}${pageData.field_og_image_url}`
              : undefined
          }
          schema={pageData?.field_og_scheema_code ?? undefined}
        />
           
      <InnerPageBanner pageBannerImg={pageData?.field_upload_banner_image_events ? constants.Image_BASE_URL + pageData?.field_upload_banner_image_events :  newsBanner} pageTitle={pageData?.field_title_news && parse(pageData?.field_title_news)}/>   
      <section className={'lightGrayBg newsList ' + FeaturedNewsStyle.newsList + ' ' + CommonStyle.spaceTB}>
        <Container className={'containerBoxed'}>
            <div className={'whiteBg newsDetail ' + FeaturedNewsStyle.newsListBlock}>
                <h2>{pageData?.field_title_news && parse(pageData?.field_title_news)}</h2>
                <div className="date">{formatDate(pageData?.field_date)}</div>
                {pageData?.view?.map((item, index) => (
                    <>
                     <img className="img-fluid w-100" src={item?.field_upload_image_fnedp && constants.Image_BASE_URL + item?.field_upload_image_fnedp} alt="" />
                       {console.log(item,"item")}
                        <p>{item?.field_details_fnedp && parse(item?.field_details_fnedp)}</p>
                    </>
                ))} 
               
                
                <div className="row newsGallery">
                    {pageData?.view?.[0]?.view?.map((item, index) => (
                        <div className="col-lg-3 col-md-6" key={index}>
                            <div className="item">  
                              {console.log(item)}
                                <img className="img-fluid w-100" src={item?.field_upload_images_fnedp && constants.Image_BASE_URL + item?.field_upload_images_fnedp} alt="" />
                            </div>
                        </div>
                    ))} 
                    
                   {pageData?.view?.map((item, index) => {
                    const pdfUrl = item?.field_upload_pdf;
// console.log(item, "pdfUrl"); 
                    return (
                      <div key={index}>
                        {pdfUrl ? (
                          <a
                            href={constants.Image_BASE_URL + pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary mt-3"
                          >
                            📄 Download PDF
                          </a>
                        ) : (
                          <p style={{ color: "gray" }}></p>
                        )}
                      </div>
                    );
                  })}
                </div>
            </div>
        </Container>    
      </section>
    </div>
    );
};
export default FeaturedNewsEventsDetailRoute;