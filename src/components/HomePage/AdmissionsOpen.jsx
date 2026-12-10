import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import { Link } from 'react-router-dom';
import { FiPhoneCall } from "react-icons/fi";
import admissionsOpen from "../../assets/images/admissionsOpen.jpg";
import constants from '../../services/constants';
const AdmissionsOpen = ({ data })=>{    
    return(
        <>
        {data && (
            <section className={'admissionsOpenBlock ' + HomeStyle.admissionsOpenBlock}>
                <img src={constants.Image_BASE_URL+""+data?.field_upload_image_admission} alt={data?.title} className={'w-100 img-fluid'} />
                <div className={CommonStyle.titleBlock + ' ' + HomeStyle.admissionsLeft}>
                    <h2 data-aos="fade-up" data-aos-delay="200">{data?.title}</h2>
                    <p data-aos="fade-up" data-aos-delay="300">{data?.field_subtitle_admission}</p>

                    <Link to={`tel:${data?.field_phone_number_admission}`} className={'btn ' + CommonStyle.buttonLine} data-aos="fade-up" data-aos-delay="400">
                        <span><FiPhoneCall /> {data?.field_phone_number_admission}</span>
                    </Link>
                </div> 
            </section>
        )}
        </>
    )
}
export default AdmissionsOpen;