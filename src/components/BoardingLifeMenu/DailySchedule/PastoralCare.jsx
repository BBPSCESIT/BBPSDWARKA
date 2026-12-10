import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import parse from "html-react-parser";
import constants from '../../../services/constants.js';


const PastoralCare = ({ subTitle, subDescription,pageImg,keyFeature, keyData }) => {

   if (!keyData?.length) return null;
  return (
    <section className={'yellowBg pastoralCareBlock ' + BoardingStyle.pastoralCareBlock + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}>
        <div className="row align-items-center">
            <div className="col-lg-6">
              <figure className={BoardingStyle.imgBlock}><img className="img-fluid w-100" src={pageImg} alt="Pastoral Care" /></figure>
            </div>
            <div className="col-lg-6">
              <div className={BoardingStyle.contentBlock}>
                  <h3 className="f40">{subTitle}</h3>
                  <p>{parse(subDescription)}</p>
              </div>
            </div>
        </div>
        <div className={'whiteBg keyFeatures ' + BoardingStyle.keyFeatures}>
          <h3 className="f40 text-center">{parse(keyFeature)}</h3>
          {/* <div className="row">
            <div className="col-lg-6">
              <div className={BoardingStyle.itemBlock}>
                <img className="img-fluid" src={keyFeatures1} alt="Tutor & Mentorship System" />
                <h4>Tutor & <br></br>Mentorship System</h4>
                <p><strong className="textGreen">Mother away from Home or Metron Role/ Warden Role/ Role of House Master</strong></p>
                <p>Every student is assigned a mentor or tutor who provides personalized guidance, monitors progress, and ensures emotional well-being. Tutors actas trusted adults, whom students can approach for advice, support, or encouragement.</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className={BoardingStyle.itemBlock}>
                <img className="img-fluid" src={keyFeatures2} alt="Emotional & Social Well-being" />
                <h4>Emotional & Social <br></br>Well-being</h4>
                <p>Trained faculty and staff promote open communication, empathy, and mutual respect. Students are encouraged to discuss their feelings and challenges, fostering emotional strength and resilience.</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className={BoardingStyle.itemBlock}>
                <img className="img-fluid" src={keyFeatures3} alt="Health & Safety First" />
                <h4>Health & <br></br>Safety First</h4>
                <p>A full-time medical team ensures continuous healthcare support, including regular check-ups and wellness initiatives. The campus remains under 24×7 surveillance, maintaining the highest standards of child safety and safeguarding.</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className={BoardingStyle.itemBlock}>
                <img className="img-fluid" src={keyFeatures4} alt="Holistic Development & Belonging" />
                <h4>Holistic Development & <br></br>Belonging</h4>
                <p>Beyond academics, students participate in co-curricular activities, hobbies, and outdoor programs that build confidence, leadership, and self-awareness. The warm community atmosphere ensures every student feels a strong sense of belonging — a true ‘home away from home.’</p>
              </div>
            </div>
          </div> */}
           <div className="row">
            {keyData.map((item, index) => (
              <div className="col-lg-6" key={index}>
                <div className={BoardingStyle.itemBlock}>
                  <img
                    className="img-fluid"
                    src={`${constants.Image_BASE_URL }${item?.field_upload_icon}`}
                    alt={item?.field_tiltle_key}
                  />

                  <h4>
                    {parse(item?.field_tiltle_key)}
                  </h4>

                  {item.field_sub_title_key && (
                    <p>
                      <strong className="textGreen">
                        {parse(item?.field_sub_title_key)}
                      </strong>
                    </p>
                  )}

                  {parse(item?.field_description_key)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
    );
};
export default PastoralCare;