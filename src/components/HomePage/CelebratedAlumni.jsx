import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import { Link } from 'react-router-dom';
import user1 from "../../assets/images/user1.png"; 
import user2 from "../../assets/images/user2.png"; 
import user3 from "../../assets/images/user3.png"; 
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import parse from 'html-react-parser';
import constants from '../../services/constants';

const CelebratedAlumni = ({data})=>{   
    const smoothScroll = () => {
        window.scroll({
          top: 0,
          left: 0,
  
        });
    }; 
     //Carousel
    const responsive = {
        desktop: { breakpoint: { max: 3000, min: 1200 }, items: 3 },

        tablet:  { breakpoint: { max: 1199, min: 992 }, items: 2 },

        smallTablet: { breakpoint: { max: 991, min: 576 }, items: 2 },

        mobile:  { breakpoint: { max: 575, min: 0 }, items: 1 }
    };
    //if (!data || !data.length || !data?.view?.length) return null;

     const alumniList = data.view;

   
    return(
        <>
            <section className={'lightGrayBg celebratedAlumniBlock ' + HomeStyle.celebratedAlumniBlock + ' ' + CommonStyle.spaceTB}>
                <div className='container-fluid'> 
                    <div className={'text-center ' + CommonStyle.titleBlock + ' ' + HomeStyle.titleBlock}>
                        {/* <h2 className='textBlack' data-aos="fade-up" data-aos-delay="200">{data?.title}</h2> */}
                        <h2 className='textBlack' data-aos="fade-up" data-aos-delay="200">Distinguished Alumni</h2>
                    </div>                    
                    <div className={HomeStyle.alumniOwlContainer} data-aos="fade-up" data-aos-delay="400">
                        <Carousel
                            responsive={responsive}
                            infinite={true}
                            autoPlay={true}
                            arrows={false}
                        >
                            
                            {alumniList?.map((item, indexalumni) => (
                            <div className={HomeStyle.alumniElementMain} key={indexalumni}>
                                <div className={HomeStyle.alumniElement}>
                                {/* Quote */}
                                <div className={HomeStyle.alumniContent}>
                                    <div
                                    dangerouslySetInnerHTML={{
                                        __html: item?.field_quote,
                                    }}
                                    />
                                </div>

                                {/* Bottom */}
                                <div
                                    className={HomeStyle.alumniBottom}
                                >
                                    <figure>
                                    <img
                                        src={`${constants.Image_BASE_URL}${item?.field_upload_image_alumni}`}
                                        alt={item?.field_name}
                                        className="img-fluid"
                                    />
                                    </figure>

                                    <div className={HomeStyle.alumniInfo}>
                                    <span>{item?.field_name}, </span>
                                    <span
                                        className={HomeStyle.textGreen}
                                        dangerouslySetInnerHTML={{
                                        __html: item?.field_details_alumni,
                                        }}
                                    />
                                    </div>
                                </div>
                                </div>
                            </div>
                            ))}
                        </Carousel>
                    </div>       
                    <div className={'text-center ' + CommonStyle.actionBottom}>
                        <Link to="/celebrated-alumni" onClick={smoothScroll} className={'btn ' + CommonStyle.buttonLine} data-aos="fade-up" data-aos-delay="300">
                            <span>Read more</span>
                        </Link>
                    </div>                                           
                </div>
            </section>
        </>
    )
}
export default CelebratedAlumni;