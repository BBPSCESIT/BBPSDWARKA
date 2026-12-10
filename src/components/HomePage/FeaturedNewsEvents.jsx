import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import news1 from "../../assets/images/news1.jpg";
import news2 from "../../assets/images/news2.jpg";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import parse from 'html-react-parser';
import DateFormat from '../Common/DateFormat';
import constants from '../../services/constants';
const FeaturedNewsEvents = ({data})=>{   
     //Carousel
    const responsive = {
        desktop: { breakpoint: { max: 3000, min: 1200 }, items: 2 },

        tablet:  { breakpoint: { max: 1199, min: 992 }, items: 2 },

        smallTablet: { breakpoint: { max: 991, min: 576 }, items: 2 },

        mobile:  { breakpoint: { max: 575, min: 0 }, items: 1 }
    };
   
    return(
        <>
            <section className={'featuredNewsBlock carouselBottom ' + HomeStyle.featuredNewsBlock + ' ' + CommonStyle.spaceTB}>
                <Container className={'containerBoxed'}>
                    <div className="row align-items-center">
                        {data && (
                            <div className="col-lg-5">
                                <div className={CommonStyle.titleBlock + ' ' + HomeStyle.titleBlock}>
                                    <h2 className='textBlack' data-aos="fade-up" data-aos-delay="200">{parse(data?.field_sub_title)}</h2>
                                    {/* <h2 className='textBlack'>Featured news <br></br>& <span className='textGreen'>events</span></h2> */}
                                    <div data-aos="fade-up" data-aos-delay="400">{parse(data?.body)}</div>
                                    <Link to={data?.field_url_news} className={'btn ' + CommonStyle.buttonLine} data-aos="fade-up" data-aos-delay="500">
                                        <span>Discover more</span>
                                    </Link>                   
                                </div>                   
                            </div>
                        )}
                        <div className="col-lg-7"> 
                            <div className={HomeStyle.newsOwlContainer} data-aos="fade-up" data-aos-delay="500">
                                <Carousel
                                    responsive={responsive}
                                    infinite={true}
                                    autoPlay={true}
                                    arrows={true}
                                >
                                    {data?.view?.length > 0 &&(
                                        data.view.map((item, indexnews) => (
                                            <div className={HomeStyle.newsElementMain} key={indexnews}>
                                                <div className={HomeStyle.newsElement}>
                                                    <figure>
                                                        <img src={constants.Image_BASE_URL+""+item?.field_upload_image_news} alt={item?.field_title_news} className={'w-100 img-fluid'} />
                                                    </figure>   
                                                    <div className={HomeStyle.newsContent}>
                                                        <div className={HomeStyle.date}>
                                                            {DateFormat({date:item?.field_date})}
                                                        </div>
                                                        <h3>{parse(item?.field_title_news)}  </h3>
                                                        {parse(item?.field_short_description)}                                                        
                                                        <Link to={`/featured-news-events/${item?.field_url_news}    `} className={CommonStyle.readMore}>Read more
                                                        </Link>
                                                    </div>
                                                </div>  
                                            </div>
                                        ))
                                    )}
                                </Carousel>
                            </div>                     
                        </div>                   
                    </div>
                </Container>
            </section>
        </>
    )
}
export default FeaturedNewsEvents;