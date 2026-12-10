import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import ourCounsellingPhilosophy from '../../../assets/images/ourCounsellingPhilosophy.webp';
import counselling1 from '../../../assets/images/counselling1.png';
import counselling2 from '../../../assets/images/counselling2.png';
import counselling3 from '../../../assets/images/counselling3.png';
import counselling4 from '../../../assets/images/counselling4.png';
import counselling1w from '../../../assets/images/counselling1w.png';
import counselling2b from '../../../assets/images/counselling2b.png';
import counselling3w from '../../../assets/images/counselling3w.png';
import counselling4b from '../../../assets/images/counselling4b.png';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
const OurCounsellingPhilosophy = ({ data }) => {
    const PhilosophyData = data?.view || [];
  return (
    <section className={`${AcademicsStyle.foundationEvalution} ${AcademicsStyle.ourCounsellingPhilosophy} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={'row align-items-center'}>
            <div className={'col-lg-5'}> 
                <figure className={AcademicsStyle.imgBlock}>
                    <img
                    src={`${constants.Image_BASE_URL}${data?.field_upload_imager_counseling || ourCounsellingPhilosophy}`}
                    alt="Our Counselling Philosophy"
                    className="img-fluid"
                    />
                </figure>
            </div>
            <div className={'col-lg-7'}> 
                <div className={AcademicsStyle.contentBlock}>
                    <div className={`text-start ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
                        <h2 className="textBlack">Our Counselling Philosophy</h2>
                        {parse(data?.body || '')}
                    </div>
                    {/* <div className={AcademicsStyle.heightBlock}>
                        <figure className={AcademicsStyle.imgBlock}>
                            <img  src={counselling1} alt="Stream Neutrality" className="img-fluid" />
                            <figcaption>Stream <br />Neutrality</figcaption>
                        </figure>
                        <figure className={AcademicsStyle.imgBlock}>
                            <img  src={counselling2} alt="Global Outlook" className="img-fluid" />
                            <figcaption>Global <br />Outlook</figcaption>
                        </figure>
                        <figure className={AcademicsStyle.imgBlock}>
                            <img  src={counselling3} alt="Psychometric Insights" className="img-fluid" />
                            <figcaption>Psychometric <br />Insights</figcaption>  
                        </figure>
                        <figure className={AcademicsStyle.imgBlock}>
                            <img  src={counselling4} alt="Industry Mentorship" className="img-fluid" />
                            <figcaption>Industry <br />Mentorship</figcaption>
                        </figure>
                    </div> */}
                </div>
            </div>
        </div>
        <div className={`${AcademicsStyle.strategicAssessmentFocus}`}>
            <div className={`row ${AcademicsStyle.row}`}>
                {PhilosophyData && PhilosophyData.length > 0 &&
                    PhilosophyData.map((item, index) => (
                        <div className={`col-lg-3 col-sm-6 ${AcademicsStyle.col}`} key={index}>
                            <div className={`${AcademicsStyle.contrentBlock}`}>
                                <img
                                src={`${constants.Image_BASE_URL}${item?.field_upload_icon_counseling || ''}`}
                                alt={item?.field_title_counseling || ''}
                                className="img-fluid"
                                />
                                <h3>{item?.field_title_counseling || ''}</h3>
                                {parse(item?.field_description_counseling || '')}
                            </div>
                        </div>
                    ))
                }
            </div>

        </div>
      </Container>
    </section>
  );
};

export default OurCounsellingPhilosophy;