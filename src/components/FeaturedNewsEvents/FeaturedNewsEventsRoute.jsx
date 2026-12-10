import React, { useState, useEffect } from 'react';
import FeaturedNewsStyle from '../Style/FeaturedNewsStyle.module.css';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import InnerPageBanner from "../Common/InnerPageBanner.jsx"; 
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom'; 
import newsBanner from "../../assets/images/newsBanner.webp"; 
import MetaTags from '../Common/MetaTag.jsx';
import { getAllData } from "../../services/routes.services.js";
import constants from "../../services/constants.js";  
import parse from 'html-react-parser';

const FeaturedNewsEventsRoute = () => { 
  const [pageData, setPageData] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6); // Show 6 items initially
  
    useEffect(() => {
      fetchApexData();
    }, []);
  
    const fetchApexData = async () => {     
      try {
            const res = await getAllData("featured-news-events");
            if (res?.data?.length) {

            const sortedData = res.data[0].view.sort((a, b) => 
                new Date(b.field_date) - new Date(a.field_date)
            );

            setPageData({
                ...res.data[0],
                view: sortedData
            });
            }
          } catch (error) {
            console.error("Apex data API Error:", error);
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
    <div className={'newsPage  ' + FeaturedNewsStyle.newsPage}>
      <InnerPageBanner pageBannerImg={newsBanner} pageTitle={pageData?.title && parse(pageData.title)} />   
      <section className={'lightGrayBg newsList ' + FeaturedNewsStyle.newsList + ' ' + CommonStyle.spaceTB}>
        <Container className={'containerBoxed'}>
            <div className={'whiteBg newsListBlock ' + FeaturedNewsStyle.newsListBlock}>
                <div className={'text-start ' + CommonStyle.titleBlock}>
                    <h2 className='textBlack'>{pageData?.title && parse(pageData.title)}</h2>
                </div>
                <div className={FeaturedNewsStyle.newsGrid}>
                  <div className="row">
                    {pageData?.view?.slice(0, visibleCount).map((item, index) => (
                      <div className="col-xl-4 col-md-6" key={index}>
                      <div className={HomeStyle.newsElementMain + ' ' + FeaturedNewsStyle.newsElementMain}>
                        <Link  to={item.field_url_news ? item.field_url_news  : `/featured-news-events/news-detail`} className={HomeStyle.newsElement + ' ' + FeaturedNewsStyle.newsElement}>
                            <figure>
                                <img src={constants.Image_BASE_URL+""+item?.field_upload_image_news} alt="" className={'w-100 img-fluid'} />
                            </figure>   
                            <div className={HomeStyle.newsContent}>
                                <div className={HomeStyle.date}>
                                    {item?.field_date && (
                                        <>
                                        <strong>
                                            {new Date(item.field_date).getDate()}
                                        </strong>
                                        {new Date(item.field_date).toLocaleString("default", { month: "short" })}
                                        </>
                                    )}
                                </div>
                                <h3>{parse(item?.field_title_news)}</h3>
                                {/* {parse(item?.field_short_description)} */}
                                <div className={HomeStyle.threelineclamp}>
                                {parse(item?.field_short_description)}
                              </div>
                                <div className={CommonStyle.readMore}>
                                    Read more
                                </div>
                            </div>  
                          </Link>
                      </div> 
                    </div>
                      ))}
                    
                  
                   
                  </div> 
                   {/* Load More Button */}
                  {pageData?.view?.length > visibleCount && (
                    <div className={'text-center ' + CommonStyle.actionBottom}>
                      <button
                        onClick={() => setVisibleCount(prev => prev + 6)}
                        className={'btn ' + CommonStyle.buttonLine}
                      >
                        <span>Load More</span>
                      </button>
                    </div>
                  )}
              </div>
            </div>
        </Container>    
      </section>
    </div>
    </>
    );
};
export default FeaturedNewsEventsRoute;