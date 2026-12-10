import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import streamPlanning from '../../../assets/images/streamPlanning.png';
import competitiveExams from '../../../assets/images/competitiveExams.png';
import globalAdmissions from '../../../assets/images/globalAdmissions.png';
import psychometricTesting from '../../../assets/images/psychometricTesting.png';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const HolisticCounsellingPolicy = ( { data } ) => {
  const HolisticData = data?.view_1 || [];
  return (
    <section className={`${AcademicsStyle.strategicAssessmentFocus} ${AcademicsStyle.holisticCounsellingPolicy} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            <h2 className="textBlack">{data?.field_title_for_holistic_counsel || 'Holistic Counselling Policy'}</h2>
            {parse(data?.field_description_for_holistic_c || '')} 
        </div>
        <div className={'row'}>
          {HolisticData[0] &&
            <div className={`col-lg-5  ${AcademicsStyle.leftBlock}`}>
              <div className={`${AcademicsStyle.contrentBlock}`}>
                <div className={`${AcademicsStyle.contrentBlockinner}`}>
                  <img
                  src={`${constants.Image_BASE_URL}${HolisticData[0]?.field_upload_icon_holisti}`}
                  alt={HolisticData[0]?.field_title_holisti || ''}
                  className="img-fluid"
                  />
                  <h3>{HolisticData[0]?.field_title_holisti || ''}</h3>
                  <p>{parse(HolisticData[0]?.field_description_holisti || '')}</p>
                </div>
              </div>
            </div>
          }
            
             <div className={`col-lg-7  ${AcademicsStyle.rightBlock}`}>
              <div className={`row  ${AcademicsStyle.row}`}>
                {HolisticData[1] &&
                  <div className={`col-lg-12 ${AcademicsStyle.greenBox}`}>
                    <div className={`${AcademicsStyle.contrentBlock}`}>
                      <img
                      src={`${constants.Image_BASE_URL}${HolisticData[1]?.field_upload_icon_holisti}`}
                      alt={HolisticData[1]?.field_title_holisti || ''}
                      className="img-fluid"
                      />
                      <h3>{HolisticData[1]?.field_title_holisti || ''}</h3>
                      <p>{parse(HolisticData[1]?.field_description_holisti || '')}</p>
                      <div className={`${AcademicsStyle.highlight}`}>
                        <span>JEE</span>
                        <span>NEET</span>
                        <span>CUET</span>
                      </div>
                    </div>
                  </div>
                }
                <div className={'col-lg-12'}>
                  <div className='row'>
                    {HolisticData &&
                      HolisticData.slice(2, 4).map((item, index) => (
                        <div className={`col-lg-6 ${AcademicsStyle.yellowBox}`} key={index}>
                          <div className={`${AcademicsStyle.contrentBlock}`}>
                            <img
                            src={`${constants.Image_BASE_URL}${item?.field_upload_icon_holisti || ''}`}
                            alt={item?.field_title_holisti || ''}
                            className="img-fluid"
                            />
                            <h3>{item?.field_title_holisti || ''}</h3>
                            <p>{parse(item?.field_description_holisti || '')}</p>
                          </div>
                        </div>
                      ))
                    }
                    
                  </div>
                </div>
              </div>
            </div>
        </div>  
      </Container>
    </section>
  );
};

export default HolisticCounsellingPolicy;