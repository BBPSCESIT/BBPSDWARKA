import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import { Link } from 'react-router-dom';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import constants from '../../services/constants';
import parse from 'html-react-parser';

const ActivityCentre = ({data})=>{   
   //Carousel
    const responsive = {
        desktopXL: {
        breakpoint: { max: 3000, min: 1600 },
        items: 1
        },
        desktop: {
        breakpoint: { max: 1600, min: 1200 },
        items: 1
        },
        tablet: {
        breakpoint: { max: 1200, min: 768 },
        items: 1
        },
        mobile: {
        breakpoint: { max: 768, min: 0 },
        items: 1
        },
    };
    return(
        <>
            {data &&(
            <section className={'whiteBg activityCentreBlock ' + HomeStyle.activityCentreBlock + ' ' + CommonStyle.spaceTB}>
                <div className={'text-center ' + CommonStyle.titleBlock}>
                    {/* <h2 className='textBlack' data-aos="fade-up" data-aos-delay="200">{data?.title}</h2> */}
                    <h2 className='textBlack' data-aos="fade-up" data-aos-delay="200">Events & Activities</h2>
                </div> 
                <div className={'activityCentreOwlContainer ' + HomeStyle.activityCentreOwlContainer} data-aos="fade-up" data-aos-delay="400">
                    <Carousel
                        responsive={responsive}
                        infinite={true}
                        autoPlay={true}
                        autoPlaySpeed={3000}
                        arrows={false}
                        showDots={false}
                        keyBoardControl={true}
                        pauseOnHover={false}
                        itemClass="carousel-item-padding"
                        >
                        {data?.view?.length > 0 &&(
                            data.view.map((item, indexactivity) => (
                                <div className={HomeStyle.activityElementMain} key={indexactivity}>
                                    <div className={ HomeStyle.activityElement}>
                                        <figure>
                                            <img src={constants.Image_BASE_URL+""+item?.field_upload_image_for_home_page} alt={item?.field_title_activity} className={'w-100 img-fluid'} />
                                        </figure>   
                                        <div className={HomeStyle.activityContent}>
                                            <h3>{item?.field_title_activity ? parse(item?.field_title_activity) : ""}</h3>
                                           <div className={HomeStyle.threeLineClamp}>
                                                {item?.field_short_description_activity ? parse(item?.field_short_description_activity) : ""}
                                                </div>
                                            <Link to={item?.field_url_activity ? item?.field_url_activity : "/activity-center"} className={'btn ' + CommonStyle.buttonLine}>
                                                <span>Read more</span>
                                            </Link>
                                        </div> 
                                    </div>  
                                </div>
                            ))
                        )}
                    </Carousel> 
                </div>  
            </section>
            )}
        </>
    )
}
export default ActivityCentre;