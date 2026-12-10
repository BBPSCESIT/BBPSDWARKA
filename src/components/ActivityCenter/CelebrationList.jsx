import React from 'react';
import AcademicsStyle from '../Style/AcademicsStyle.module.css';
import BeyondAcademicsStyle from '../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import { Link } from 'react-router-dom';
import activityCenterBaneer1 from "../../assets/images/activityCenterBaneer1.jpg"; 
import activityCenterBaneer2 from "../../assets/images/activityCenterBaneer2.jpg"; 
import activityCenterBaneer3 from "../../assets/images/activityCenterBaneer3.jpg"; 
import activityCenterBaneer4 from "../../assets/images/activityCenterBaneer4.jpg"; 
import parse from "html-react-parser";
import constants from '../../services/constants.js';
const CelebrationList = ({data} ) => { 
  if(!data || data.length === 0) {
    return null; 
  } 
  return (
    <section className={'lightGraySecBg academicSupportBlock ' +  AcademicsStyle.academicSupportBlock + ' ' + BeyondAcademicsStyle.sportsOutward + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}>
        <div className={AcademicsStyle.academicList}> 
           {data?.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
          <div  key={index} className={'row g-0 ' + AcademicsStyle.row + ' ' +  (isEven ? " " + BeyondAcademicsStyle.row : "")}    >
            <div className='col-xl-6'>
              <figure className={AcademicsStyle.imgBlock}>
                <img src={constants.Image_BASE_URL+""+item?.field_upload_image_activity} alt={item?.field_title_activity} className='img-fluid w-100' />
              </figure>
            </div>
            <div className='col-xl-6'>
              <div className={AcademicsStyle.contentBlock}>  
                <div className={AcademicsStyle.content}>    
                  <h3 className="f40">{item?.field_title_activity ? parse(item?.field_title_activity) : ""}</h3>
                  <p>{item?.field_short_description_activity ? parse(item?.field_short_description_activity) : ""}</p>
                </div>
              </div>
            </div>
          </div>
            )})}
         
          {/* <div className={'row g-0 ' + AcademicsStyle.row}>
            <div className='col-xl-6'>
              <figure className={AcademicsStyle.imgBlock}>
                <img src={activityCenterBaneer1}  alt="Celebration" className='img-fluid w-100' />
              </figure>
            </div>
            
            <div className='col-xl-6'>
              <div className={AcademicsStyle.contentBlock}>  
                <div className={AcademicsStyle.content}>    
                  <h3 className="f40">Facilities & Accommodation</h3>
                  <ul>
                    <li>Spacious dormitories with individual beds and storage lockers </li> 

                    <li>Attached rooms for staff and medical supervision </li>

                    <li>Multiple bathrooms and hygienic facilities </li>

                    <li>24×7 supervision ensuring safety and well-being </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className={'row g-0 ' + AcademicsStyle.row + ' ' + BeyondAcademicsStyle.row}>
            <div className='col-xl-6'>
              <figure className={AcademicsStyle.imgBlock}>
                <img src={activityCenterBaneer2} alt="Celebration" className='img-fluid w-100' />
              </figure>
            </div>
            <div className='col-xl-6'>
              <div className={AcademicsStyle.contentBlock}>  
                <div className={AcademicsStyle.content}>    
                  <h3 className="f40">Nutritious & Balanced Meals</h3>
                  <p>Special emphasis is placed on providing wholesome, hygienic, and balanced meals throughout the stay. Carefully planned menus ensure students receive the nutrition required to stay energetic and active during their adventurous schedule.</p>
                </div>
              </div>
            </div>
          </div>
          <div className={'row g-0 ' + AcademicsStyle.row}>
            <div className='col-xl-6'>
              <figure className={AcademicsStyle.imgBlock}>
                <img src={activityCenterBaneer4}  alt="Celebration" className='img-fluid w-100' />
              </figure>
            </div>
            
            <div className='col-xl-6'>
              <div className={AcademicsStyle.contentBlock}>  
                <div className={AcademicsStyle.content}>    
                  <h3 className="f40">Creating Lifelong Memories</h3>
                  <p>Every visit to the BBPS DWARKA Activity Centre becomes a journey of growth, bonding, and unforgettable memories. The structured routine, engaging activities, and supportive environment help students develop independence and life skills that stay with them far beyond the trip.</p>
                </div>
              </div>
            </div>
          </div> */}
         </div>
      </Container>
    </section>
    );
};
export default CelebrationList;