import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import Container from 'react-bootstrap/Container';
import location from "../../assets/images/location.png";
import parse from 'html-react-parser';
import Typing from '../UI/Typing';
import { motion } from "framer-motion";
import { IoLocationSharp } from "react-icons/io5";
import Marquee from "react-fast-marquee";7

const Features = ({dataHighlight, dataLocation})=>{   
   const locationData = dataLocation[0];
const rawHtml = String(dataHighlight[0]?.body || "");
const noTags = rawHtml.replace(/<[^>]+>/g, "");
const cleanText = noTags.replace(/&nbsp;/g, " ");
    return(
        <>
            <section className={'highlightBlock ' + HomeStyle.highlightBlock}>
                <Container className={'containerBoxed'}>
                    {dataHighlight?.length > 0 && (
                    <div className="row g-0">
                        <div className="col-md-2">
                        <motion.div
                            className={HomeStyle.highlightTitle}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                        >
                            {dataHighlight[0]?.title}
                        </motion.div>
                        </div>

                        <div className="col-md-10">
                        <div className={HomeStyle.highlightResult}>
                            <Marquee
                            speed={50}
                            pauseOnHover={true}
                            gradient={false}
                            direction="left"
                            autoFill={true}
                            >
                            {dataHighlight[0]?.view?.map((item, index) => (
                                <span
                                key={index}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    marginRight: "80px",
                                }}
                                >
                                {parse(item.field_highlights)}
                                </span>
                            ))}
                            </Marquee>
                        </div>
                        </div>
                    </div>
                    )}
                </Container>
            </section>
            <section className={'featuresBlock ' + HomeStyle.featuresBlock}>
                <Container className={'containerBoxed'}>
                    <div className={HomeStyle.features}>
                         {locationData && (
                            <div className={HomeStyle.locationCard} data-aos="fade-right" data-aos-delay="200">
                                <div className={HomeStyle.locationIcon}>
                                     <IoLocationSharp />
                                </div>
                                    <div className={HomeStyle.locationText}> 
                                        {/* <p>{locationData?.title}</p> */}
                                        {parse(locationData?.body)}
                                    </div>
                            </div>
                        )}
                        <div className={HomeStyle.featureCards}>
                            {locationData?.view?.length > 0 &&
                                locationData.view.map((item, indexfeature) => (
                                    <div className={HomeStyle.featureCard} key={indexfeature} data-aos="fade-up" data-aos-delay={indexfeature * 200}>
                                        <div className={HomeStyle.featureTitle}>{parse(item?.field_details)}</div>
                                    </div>
                                ))  
                            }
                            {/* <div className={HomeStyle.featureCard}>
                                <div className={HomeStyle.featureTitle}>20-acre hilltop campus</div>
                            </div>
                            <div className={HomeStyle.featureCard}>
                                <div className={HomeStyle.featureTitle}>CBSE-affiliated Co-educational</div>
                            </div>
                            <div className={HomeStyle.featureCard}>
                                <div className={HomeStyle.featureTitle}>Reputed faculty with continuous upskilling</div>
                            </div>
                            <div className={HomeStyle.featureCard}>
                                <div className={HomeStyle.featureTitle}>World-className infrastructure</div>
                            </div> */}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    )
}
export default Features;