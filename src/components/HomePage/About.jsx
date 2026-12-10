import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import CESlogo from "../../assets/images/CESlogo.svg";
import MetaTags from '../Common/MetaTag';
import parse from 'html-react-parser';
import constants from '../../services/constants';
import ContentLoader from 'react-content-loader';

import bbspImg from "../../assets/images/about-bbsp-img.webp";

const AboutLoader = (props) => (
    <ContentLoader 
      speed={2}
      width={1000}
      height={400}
      viewBox="0 0 1000 400"
      backgroundColor="#f3f3f3"
      foregroundColor="#ecebeb"
      {...props}
    >
      <rect x="0" y="0" rx="3" ry="3" width="350" height="40" /> 
      <rect x="0" y="60" rx="3" ry="3" width="400" height="15" /> 
      <rect x="0" y="90" rx="3" ry="3" width="380" height="15" /> 
      <rect x="0" y="120" rx="3" ry="3" width="200" height="50" /> 
      <rect x="500" y="0" rx="10" ry="10" width="200" height="150" /> 
      <rect x="750" y="0" rx="10" ry="10" width="200" height="150" />
      <rect x="500" y="180" rx="3" ry="3" width="450" height="15" />
      <rect x="500" y="210" rx="3" ry="3" width="450" height="15" />
    </ContentLoader>
  )

const About = ({data})=>{   
    // if(!data){
    //     return(
    //         <section className={'yellowBg aboutBlock ' + HomeStyle.aboutBlock + ' ' + CommonStyle.spaceTB}>
    //             <Container className={'containerBoxed'}>
    //                 <AboutLoader />
    //             </Container>
    //         </section>
    //     )
    // }
    // console.log("About data:", data); // Debugging log
    return(
        
        <>
         <MetaTags
                title={data?.field_meta_title && data?.title}
                description={data?.field_meta_description ?? undefined}
                keywords={data?.field_meta_keywords ?? undefined}
                canonicalUrl={data?.field_canonical_url ?? undefined}
                ogType={data?.field_og_type ?? "website"}
                ogTitle={data?.field_og_title ?? data?.title}
                ogDescription={data?.field_og_description ?? undefined}
                ogUrl={data?.field_og_url ?? undefined}
                ogImage={
                    data?.field_og_image_url
                    ? `${constants.Image_BASE_URL}${data.field_og_image_url}`
                    : undefined
                }
                schema={data?.field_og_scheema_code ?? undefined}
                />
            <section className={'aboutBlock ' + HomeStyle.aboutBlock + ' ' + CommonStyle.spaceTB}>
                <Container className={'containerBoxed containerSpace'}>
                    <div className="row">
                        <div className="col-lg-5">
                            {data && (
                                <div className={CommonStyle.titleBlock + ' ' + HomeStyle.aboutLeft} data-aos="fade-up" data-aos-delay="300">
                                    <h2>{data?.title}</h2>
                                    {parse(String(data?.body))}
                                    {/* <p>Established in 1997, BBPS, Dwarka stands as a beacon of excellence, innovation, and visionary education. Honoured with the Excellence in Education Award by the Hon’ble Chief Minister of Delhi and recognised as the Best Private Unaided School (South Region) by the Directorate of Education, Govt. of NCT Delhi (2023), the school has consistently set benchmarks at national and international levels. A proud recipient of prestigious...</p> */}
                                
                                    <Link to={data?.field_url_about} className={'btn ' + CommonStyle.buttonLine}>
                                        <span>Discover more</span>
                                    </Link>
                                </div> 
                            )}
                        </div>
                        <div className='col-lg-7'>
                            <div className={HomeStyle.aboutImg} data-aos="fade-up" data-aos-delay="500">
                                <img src={bbspImg} alt='' />
                            </div>
                        </div>
                        {/* <div className="col-lg-8">
                            {data?.view && (
                                <div className={HomeStyle.aboutRight}>
                                    <img data-aos="fade-up" data-aos-delay="100" className={'img-fluid ' + HomeStyle.bannerImg} src={constants.Image_BASE_URL+""+data?.field_upload_logo} alt='CESlogo' />
                                    <div className={HomeStyle.bannerWrapper} data-aos="fade-up" data-aos-delay="300">
                                    <img
                                        className={'img-fluid ' + HomeStyle.bannerImg}
                                        src={constants.Image_BASE_URL + data?.field_upload_years_logo}
                                        alt="80 Years"
                                    />
                                    <div className={HomeStyle.bannerText}>
                                        <h4>{parse(data?.field_years_details)}</h4>
                                    </div>
                                    </div>
                                    <ul>
                                        {data?.view?.length > 0 &&
                                            data.view.map((item, index) => (
                                                <li key={index} data-aos="fade-up" data-aos-delay="500">
                                                    {parse(item?.field_details_about)}
                                                </li>
                                            ))
                                        }
                                    </ul>
                                </div>
                            )}
                        </div> */}
                    </div>
                </Container>
            </section>
        </>
    )
}
export default About;