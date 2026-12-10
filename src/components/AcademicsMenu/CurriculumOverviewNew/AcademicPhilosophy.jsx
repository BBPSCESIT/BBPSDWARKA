import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import academicPhilosophy from '../../../assets/images/academicPhilosophy.jpg';
import { Link } from 'react-router-dom';


const AcademicPhilosophy = ( { title, desc, imgbanner ,url} ) => {
  return (

    <section className={`${AcademicsStyle.foundationEvalution} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={'row align-items-center'}>
            <div className={'col-lg-6'}> 
                <figure className={AcademicsStyle.imgBlock}>
                    <img
                    src={imgbanner || academicPhilosophy}
                    alt="Foundation Evaluation"
                    className="img-fluid"
                    />
                </figure>
            </div>
            <div className={'col-lg-6'}> 
                <div className={AcademicsStyle.contentBlock}>
                    <div className={`text-start ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
                        <h2 className="textBlack">{title || "Academic Philosophy"}  </h2>
                       {desc}
                        {/* <Link to={url} className={'btn ' + CommonStyle.buttonLine}>
                            <span>Learn More</span>
                        </Link> */}
                    </div>
                </div>
            </div>
        </div>
      </Container>
    </section>
  );
};

export default AcademicPhilosophy;