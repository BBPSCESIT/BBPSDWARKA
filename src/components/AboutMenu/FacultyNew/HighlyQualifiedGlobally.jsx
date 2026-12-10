import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import globalCertification from '../../../assets/images/globalCertification.png';
import global1 from '../../../assets/images/global1.png';
import global2 from '../../../assets/images/global2.png';
import global3 from '../../../assets/images/global3.png';
import global4 from '../../../assets/images/global4.png';
import certifiedQualifications from '../../../assets/images/certifiedQualifications.png';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
import { decode } from "html-entities";

const HighlyQualifiedGlobally = ({ detail }) => {
   const certifications = detail?.view || [];
  return (

    <section className={`${AcademicsStyle.strategicAssessmentFocus} ${AcademicsStyle.highlyQualifiedGlobally} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock}`}>
          <h2 className="textBlack">{detail?.field_title_for_certified_educat && parse(detail.field_title_for_certified_educat)}
          </h2>
           {detail?.field_description_faculty &&
            parse(detail.field_description_faculty)}
        </div>
        <div className={'row'}>
          {certifications?.map((item, index) => (
            <div  key={index}
              className={`col-lg-6 ${index === 0 ? AcademicsStyle.leftBlock : `${AcademicsStyle.rightBlock} ${AcademicsStyle.greenBox}`}`}>
              <div className={`${AcademicsStyle.contrentBlock}`}>
                <div className={`${AcademicsStyle.contrentBlockinner} ${AcademicsStyle.globalcertificatecss} ${AcademicsStyle.globalItem}`}>
                  {item?.field_upload_icon_educators && (
                  <img
                    src={`${constants.Image_BASE_URL}${item.field_upload_icon_educators}`}
                    alt={item?.field_title_educators}
                    className="img-fluid"
                  />
                )}

                  <h3>{item?.field_title_educators && parse(item.field_title_educators)}</h3>
                  {/* <div className={`${AcademicsStyle.globalItem}`}>
                    <div className={`${AcademicsStyle.item}`}><img src={global1} alt="Microsoft Innovative Educator (MIE) Experts" className='img-fluid' />Microsoft Innovative Educator (MIE) Experts</div>
                    <div className={`${AcademicsStyle.item}`}><img src={global2} alt="Microsoft Certified Educators" className='img-fluid' />Microsoft Certified Educators</div>
                    <div className={`${AcademicsStyle.item}`}><img src={global3} alt="Google Certified Educators" className='img-fluid' />Google Certified Educators</div>
                    <div className={`${AcademicsStyle.item}`}><img src={global4} alt="Inclusive Education Practitioners" className='img-fluid' />Inclusive Education Practitioners</div>
                  </div> */}
                  {/* <ul >
                    <li >   <img src={global1}  alt="Microsoft Innovative Educator (MIE) Experts"  />
                      Microsoft Innovative Educator (MIE) Experts
                    </li>
                    <li >
                      <img src={global2} alt="Microsoft Certified Educators" />
                      Microsoft Certified Educators
                    </li>

                    <li > <img src={global3} alt="Google Certified Educators" />
                      Google Certified Educators
                    </li>

                    <li> <img src={global4}  alt="Inclusive Education Practitioners" />
                      Inclusive Education Practitioners
                    </li>
                  </ul> */}
                   {item?.field_description_educators &&
                    parse(decode(decode(item.field_description_educators)))}
                </div>
              </div>
            </div>
          ))}
         
        </div>
         {detail?.field_short_description_for_cert && (
          <div className={AcademicsStyle.quote}>
            {parse(detail.field_short_description_for_cert)}
          </div>
        )}
 
      </Container>
    </section>
  );
};

export default HighlyQualifiedGlobally;