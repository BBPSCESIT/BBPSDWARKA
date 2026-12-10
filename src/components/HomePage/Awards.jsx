import React, { useState, useEffect } from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import award1 from "../../assets/images/award1.jpg";
import award2 from "../../assets/images/award2.jpg";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import constants from '../../services/constants';
import { getAllData } from '../../services/routes.services.js';
import parse from 'html-react-parser';

const Awards = ({ data})=>{      
    //Carousel
    const [awardsItems, setAwardsItems] = useState([]);

    useEffect(() => {
        const fetchAwards = async () => {
            try {
                const res = await getAllData("awards-page");
                if (res?.data?.length > 0 && Array.isArray(res.data[0]?.view)) {
                    const items = res.data[0].view.flatMap((tab) => tab?.view || []);
                    setAwardsItems(items);
                }
            } catch (error) {
                console.error("Awards API Error:", error);
            }
        };
        fetchAwards();
    }, []);
      const responsive = {
           desktop: { breakpoint: { max: 3000, min: 1200 }, items: 2 },
   
           tablet:  { breakpoint: { max: 1199, min: 992 }, items: 2 },
   
           smallTablet: { breakpoint: { max: 991, min: 768 }, items: 2 },
   
           mobile:  { breakpoint: { max: 767, min: 0 }, items: 1 }
       };

    return(
        <>
            <section className={'lightGrayBg awardsBlock  carouselBottom ' + HomeStyle.awardsBlock + ' ' + CommonStyle.spaceTB}>
                {data && (
                    <Container className={'containerBoxed'}>
                        <div className={'text-center ' + CommonStyle.titleBlock }>
                            <h2 className='textBlack' data-aos="fade-up" data-aos-delay="200">
                                {typeof data?.title === "string" ? parse(data.title) : ""}
                            </h2>                          
                        </div> 
                        <div className={HomeStyle.awardsOwlContainer} data-aos="fade-up" data-aos-delay="400">
                            <Carousel
                                    responsive={responsive}
                                    infinite={true}
                                    autoPlay={false}
                                    arrows={true}
                                >
                                {awardsItems?.length > 0 &&
                                    awardsItems.map((item, index) => {
                                        return(
                                            <div
                                                className={HomeStyle.awardElementMain}
                                                key={item?.nid || item?.id || index}
                                                >
                                                <div className={'row g-0 align-items-center ' + HomeStyle.awardElement}>
                                                    <div className="col-md-5">
                                                        <figure>
                                                            <img src={constants.Image_BASE_URL+""+item?.field_upload_image_awards_page} alt={item?.field_title_awards_page} className={'w-100 img-fluid'} />
                                                        </figure>   
                                                    </div>
                                                    <div className="col-md-7">
                                                        <div className={HomeStyle.awardContent}>
                                                            <h3>{typeof item?.field_title_awards_page === "string" ? parse(item.field_title_awards_page) : ""}
                                                                </h3>
                                                            <div className={HomeStyle.shortDescription}>   
                                                            {
                                                            typeof item?.field_description_awards_page === "string"
                                                                ? parse(item.field_description_awards_page)
                                                                : null
                                                            }
                                                            </div>
                                                            <Link to={item?.field_url_awards_page ? `/awards-detail/${item.field_url_awards_page}` : '#'} className={CommonStyle.readMore}>
                                                                Read more
                                                            </Link>
                                                        </div> 
                                                    </div> 
                                                </div>  
                                            </div> 
                                        )
                                    })
                                } 
                            </Carousel> 
                        </div>           
                        <div className={'text-center ' + CommonStyle.actionBottom + ' ' + HomeStyle.actionAwards}>
                            <Link to={data?.field_url_awards} className={'btn ' + CommonStyle.buttonLine} data-aos="fade-up" data-aos-delay="300">
                                <span>view more</span>
                            </Link>
                        </div>
                    </Container>
                )}
            </section>
        </>
    )
}
export default Awards;