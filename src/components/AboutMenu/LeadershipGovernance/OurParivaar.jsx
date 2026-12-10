import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import Slider from "react-slick";
import { getAllData } from '../../../services/routes.services';
import constants from '../../../services/constants';
import parse from 'html-react-parser';
const OurParivaar = ()=>{   
    const [parivaarData, setParivaarData] = useState([]);
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await getAllData('leadership-governance-our-parivaar');
          setParivaarData(response?.data?.[0]);
        } catch (error) {
          console.error("API Error:", error);
        }
      };
        fetchData();
    }, []);  
    //Carousel
    const settings = {
        className: "center",
        centerMode: true,
        infinite: true,
        centerPadding: "450px",
        slidesToShow: 1,
        autoplay: true,
        dots: false, 
        arrows: true,
        speed: 300,
        responsive: [
        { breakpoint: 1400, settings: { slidesToShow: 1, centerPadding: "350px" } },
        { breakpoint: 1200, settings: { slidesToShow: 1, centerPadding: "250px" } },
        { breakpoint: 992, settings: { slidesToShow: 1, centerPadding: "150px" } },
        { breakpoint: 768, settings: { slidesToShow: 1, centerPadding: "0px" } },
        { breakpoint: 480, settings: { slidesToShow: 1, centerPadding: "0px" } },
        ],
    };

    return(
        <section className={'whiteBg ourParivaarBlock ' + AboutStyle.ourParivaarBlock + ' ' + CommonStyle.spaceTB}>
            <div className={'text-center ' + CommonStyle.titleBlock + ' ' + AboutStyle.titleBlock}>
                <Container className={'containerBoxed'}>
                    <h2 className='textBlack'>{parivaarData?.field_our_parivaar_title}</h2>
                    <h3>{parivaarData?.field_our_parivaar_subtitle}</h3> 
                </Container>                      
            </div> 
            <div className={'ourParivaarOwlContainer ' + AboutStyle.ourParivaarOwlContainer}>
                <Slider {...settings}>
                    {parivaarData?.view?.length > 0 &&(
                        parivaarData.view.map((item, index) => (
                            <div className={'ourParivaarElement ' + AboutStyle.ourParivaarElement} key={index}>
                                <figure>
                                    <img src={constants.Image_BASE_URL+""+item?.field_upload_image_ourp} alt="" className={'w-100 img-fluid'} />
                                </figure>
                                <div className={'ourParivaarContent ' + AboutStyle.ourParivaarContent}>
                                    <p>{item?.field_description_ourp ? parse(String(item?.field_description_ourp)) : ""}</p> 
                                </div>
                            </div>
                        ))
                    )}
                </Slider> 
            </div>  
        </section>
    )
}
export default OurParivaar;