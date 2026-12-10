import React, { useState } from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import { Link } from 'react-router-dom';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import constants from '../../services/constants';


const OurSchools = ({ data })=>{  
  
    const totalItems = data.length;;
    const [currentIndex, setCurrentIndex] = useState(1);
    const [isFirstLoad, setIsFirstLoad] = useState(true);

    //Carousel
    const responsive = {
        desktop: { breakpoint: { max: 3000, min: 1200 }, items: 3.5 },

        tablet:  { breakpoint: { max: 1199, min: 992 }, items: 2.5 },

        smallTablet: { breakpoint: { max: 991, min: 576 }, items: 2 },

        mobile:  { breakpoint: { max: 575, min: 0 }, items: 1 }
    };

    


    return(
        <section className={'schoolPresence ' + HomeStyle.schoolPresence + ' ' + CommonStyle.spaceTB}>
            <div className={'ourSchools carouselBottom ' + HomeStyle.ourSchools}>
                {/* <div className={'text-center ' + CommonStyle.titleBlock}>
                    <h2 className='textBlack' data-aos="fade-up" data-aos-delay="200">
                        Our Schools
                    </h2>
                </div> */}

                <div className={HomeStyle.schoolsOwlContainer} data-aos="fade-up" data-aos-delay="500">
                    <Carousel responsive={responsive} infinite={true} autoPlay={true}arrows={true} 
                 afterChange={(prev, { currentSlide }) => {
                                if (isFirstLoad) {
                                    setCurrentIndex(1);
                                    setIsFirstLoad(false);
                                    return;
                                }

                                // 1️⃣ Convert decimal to integer
                                const slideIndex = Math.floor(currentSlide);

                                // 2️⃣ Wrap index for infinite loop
                                const index = (slideIndex % totalItems) + 1;

                                setCurrentIndex(index);
                                }}

                        >
                       
                        {data.map((school, indexschool) => (
                            <div className={HomeStyle.schoolElementMain} key={indexschool}>
                                <div className={HomeStyle.schoolElement}>

                                {/* IMAGE */}
                                <figure>
                                    <img
                                    src={constants.Image_BASE_URL+""+school?.field_upload_image_scool}
                                    alt={school?.field_school_name}
                                    className={'w-100 img-fluid ' + HomeStyle.schoolsImg}
                                    />
                                </figure>

                                {/* NORMAL VIEW */}
                                <div className={`${HomeStyle.schoolContent} ${HomeStyle.schoolContentStop}`}>
                                    <h3>{school?.field_school_name}</h3>
                                    <ul>
                                    <li>
                                        <Link
                                        to={school?.field_get_directions_link || "#"}
                                        target="_blank" data-discover="true"
                                        >
                                        GET DIRECTIONS
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                        to={school?.field_learn_more_link || "#"} data-discover="true"
                                        >
                                        Learn more
                                        </Link>
                                    </li>
                                    </ul>
                                </div>

                                {/* HOVER VIEW */}
                                <div className={`${HomeStyle.schoolContent} ${HomeStyle.schoolContentHover}`}>
                                    <h3>
                                    {school?.field_school_name.split(" ")[0]}{" "}
                                    <strong>{school?.field_school_name.split(" ").slice(1).join(" ")}</strong>
                                    </h3>

                                    <div className={HomeStyle.schoolStats}>
                                    <div className={HomeStyle.number}>
                                        <strong>{school?.field_student}</strong>
                                        <p>Students</p>
                                    </div>
                                    <div className={HomeStyle.number}>
                                        <strong>{school?.field_faculty}</strong>
                                        <p>Faculty</p>
                                    </div>
                                    <div className={HomeStyle.number}>
                                        <strong>{school?.field_acres}</strong>
                                        <p>Area</p>
                                    </div>
                                    <div className={HomeStyle.number}>
                                        <strong>{school?.field_rating}</strong>
                                        <p>Curriculum</p>
                                    </div>
                                    </div>

                                    <ul>
                                    <li>
                                        <Link
                                        to={school?.field_get_directions_link || "#"}
                                        target="_blank"
                                        >
                                        GET DIRECTIONS
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                        to={school?.field_learn_more_link || "#"}
                                        >
                                        Learn more
                                        </Link>
                                    </li>
                                    </ul>
                                </div>

                                </div>
                            </div>
                            ))}

                    </Carousel>
                    <div className={HomeStyle.carouselCounter}>
                        <div className={HomeStyle.current}>{String(currentIndex).padStart(2, '0')}</div> /
                        <div className={HomeStyle.total}>{String(totalItems).padStart(2, '0')}</div>
                    </div>         
                </div>  
            </div>
         
        </section>
    )
}
export default OurSchools;