import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import rootedCompassion from '../../../assets/images/rootedCompassion.jpg';

const OurCounsellingPhilosophy = ({ roottitle, rootdesc, rootimg }) => {
  return (

    <section className={`${AcademicsStyle.foundationEvalution} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={'row align-items-center'}>
            <div className={'col-lg-6'}> 
                <figure className={AcademicsStyle.imgBlock}>
                    <img
                    src={rootimg ? rootimg : rootedCompassion}
                    alt="Rooted in compassion"
                    className="img-fluid"
                    />
                </figure>
            </div>
            <div className={'col-lg-6'}> 
                <div className={AcademicsStyle.contentBlock}>
                    <div className={`text-start ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
                        <h2 className="textBlack">{roottitle }</h2>
            
                        <p>{rootdesc || "At Bal Bharati Public School, Dwarka, we are committed to creating a caring, safe, and inclusive environment where every child feels valued and respected. Guided by empathy, equity, and mutual respect, we celebrate diversity and nurture a strong sense of belonging. Through robust safety measures, emotional well-being programmes, and inclusive learning practices, we support the holistic development of every learner. Our aim is to empower each child with confidence, compassion, and the opportunity to realise their fullest potential."}</p>
                    </div>
                </div>
            </div>
        </div>
      </Container>
    </section>
  );
};

export default OurCounsellingPhilosophy;