import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import { Link } from 'react-router-dom';
import headmasterSpeak from "../../assets/images/master_img.jpg";
import Slider from "react-slick";
import parse from 'html-react-parser';
import constants from '../../services/constants';
const HeadmasterSpeaks = ({ data })=>{  
    // console.log(data)  
    //Carousel
//     const settings = {
//     dots: false,
//     speed: 300,
//     slidesToShow: 1,
//     arrows: true,
//     focusOnSelect: true,
//     center: true,
//     infinite: true,
//     autoplay: true,
//     responsive: [
//       { breakpoint: 1400, settings: { slidesToShow: 1 } },
//       { breakpoint: 1200, settings: { slidesToShow: 1 } },
//       { breakpoint: 768, settings: { slidesToShow: 1 } },
//       { breakpoint: 480, settings: { slidesToShow: 1 } },
//     ],
//   };
    return(
        <>
            {data && (
                <section className={'headmasterSpeaksBlock ' + HomeStyle.headmasterSpeaksBlock + ' ' + CommonStyle.spaceTB}>
                    
                    <div className='container'> 
                        <div className={HomeStyle.headmasterOwlContainer}>
                            {data?.length > 0 &&(
                                data.map((item, index) => (
                                    <div className={HomeStyle.headmasterElement} key={index}>
                                        <div className={HomeStyle.headmasterImage} data-aos="fade-up" data-aos-delay="200">
                                            <img src={`${constants.Image_BASE_URL}${item?.field_upload_image_master}`} alt={item?.title} className={'w-100 img-fluid'} />
                                        </div>
                                        <div className={CommonStyle.titleBlock + ' ' + HomeStyle.content}>
                                            <h2 data-aos="fade-up" data-aos-delay="400">{parse(item?.field_subtitle_master)}</h2>
                                            <h3 data-aos="fade-up" data-aos-delay="600">{parse(item?.field_master_quote)}</h3>
                                            <div data-aos="fade-up" data-aos-delay="800">
                                                {parse(item?.field_short_description_headmast)}
                                            </div>
                                            <h4 data-aos="fade-up" data-aos-delay="1000">{item?.title}</h4>
                                            <Link to={item?.field_url_master} className={'btn ' + CommonStyle.buttonLine} data-aos="fade-up" data-aos-delay="600">
                                                <span>Read more</span>
                                            </Link>
                                        </div> 
                                    </div> 
                                ))
                            )}
                        </div>
                    </div>
                </section>
            )}
        </>
    )
}
export default HeadmasterSpeaks;