import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import formativeBalance from '../../../assets/images/formativeBalance.png';
import cbseStandards from '../../../assets/images/cbseStandards.png';
import participation from '../../../assets/images/participation.png';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
const StrategicAssessmentFocus = ({data}) => {

  const StrategicData = data?.view || []; 
  return (

    <section className={`${AcademicsStyle.strategicAssessmentFocus} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">{data?.field_strategic_assessment_focus || 'Strategic Assessment Focus'}</h2>

        </div>
        <div className={'row'}>
            <div className={`col-lg-6 ${AcademicsStyle.leftBlock}`}>
              <div className={`${AcademicsStyle.contrentBlock}`}>
                <div className={`${AcademicsStyle.contrentBlockinner}`}>
                  <img
                  src={`${constants.Image_BASE_URL}${StrategicData[0]?.field_upload_icon_assessment || ''}`}
                  alt="Foundation Evaluation"
                  className="img-fluid"
                  />
                  <h3>{parse(StrategicData[0]?.field_title_assessment || '')}</h3>
                  {parse(StrategicData[0]?.field_description_assessment || '')}
                </div>
              </div>
            </div>
             <div className={`col-lg-6 ${AcademicsStyle.rightBlock}`}>
              <div className={`row  ${AcademicsStyle.row}`}>
                <div className={`col-lg-12 ${AcademicsStyle.greenBox}`}>
                  <div className={`${AcademicsStyle.contrentBlock}`}>
                    <img
                    src={`${constants.Image_BASE_URL}${StrategicData[1]?.field_upload_icon_assessment || ''}`}
                    alt="CBSE Standards"
                    className="img-fluid"
                    />
                    <h3>{parse(StrategicData[1]?.field_title_assessment || '')}</h3>
                    {parse(StrategicData[1]?.field_description_assessment || '')}
                  </div>
                </div>
                <div className={`col-lg-12  ${AcademicsStyle.yellowBox}`}>
                  <div className={`${AcademicsStyle.contrentBlock}`}>
                    <img
                    src={`${constants.Image_BASE_URL}${StrategicData[2]?.field_upload_icon_assessment || ''}`}
                    alt="Participation"
                    className="img-fluid"
                    />
                    <h3>{parse(StrategicData[2]?.field_title_assessment || '')}</h3>
                    {parse(StrategicData[2]?.field_description_assessment || '')}
                  </div>
                </div>
              </div>
            </div>
        </div>  
      </Container>
    </section>
  );
};

export default StrategicAssessmentFocus;