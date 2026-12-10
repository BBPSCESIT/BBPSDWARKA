import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import { Link } from 'react-router-dom';
import constants from '../../services/constants';
import parse from "html-react-parser";

const OurPillars = ({ data })=>{   
    //console.log(data);
    return(
        <>
        {data && (
            <section className={'pillarsBlock ' + HomeStyle.pillarsBlock + ' ' + CommonStyle.spaceTB}>
                <div className={'text-center ' + CommonStyle.titleBlock}>
                    <h2 className='textBlack' data-aos="fade-up" data-aos-delay="200">
                        {data?.title}
                    </h2>
                </div> 
                <div className={HomeStyle.pillarsList}>
                    {data?.view?.length > 0 &&
                        data.view.map((item, pillars) => (
                            <div className={HomeStyle.item} key={pillars} data-aos="fade-up" data-aos-delay={pillars * 300}>
                                <div className={HomeStyle.imgBlock}> 
                                    <img className="img-fluid w-100" src={constants.Image_BASE_URL+""+item?.field_upload_image} alt={parse(item?.field_title ?? '')} />
                                </div> 
                                <div className={HomeStyle.content}> 
                                    <Link to={item?.field_url_pillars}>{parse(item?.field_title ?? '')}</Link>
                                </div>
                            </div>
                        ))
                    }
                </div>
                
                {/* <div className={'text-center ' + CommonStyle.actionBottom}>
                    <Link to={data?.field_url_pillars} className={'btn ' + CommonStyle.buttonLine}>
                        <span>Explore more</span>
                    </Link>
                </div> */}
            </section>
        )}
        </>
    )
}
export default OurPillars;