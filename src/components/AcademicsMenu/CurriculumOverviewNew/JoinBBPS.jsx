import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';

const JoinBBPS = ({details}) => {
  return (

    <section className={`${AcademicsStyle.haveQuestions} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            {/* <h2>Join BBPS Dwarka</h2>
            <p>Join one of the best CBSE schools in India, where academic excellence, experiential learning, inclusive education, inquiry-based pedagogy, innovation, collaborative learning, and strong values come together to shape future-ready leaders.</p>
        </div>    
          <div className={'text-center ' + CommonStyle.actionBottom + ' ' + AcademicsStyle.actionhaveQuestions}>
            <Link to='' className={'btn ' + CommonStyle.buttonLine}>
                <span>Admission Enquiry</span>
            </Link>
            <Link to='' className={'btn ' + CommonStyle.buttonLine}>
                <span>Download Prospectus</span>
            </Link> */}
            {details}
          </div>
      </Container>
    </section>
  );
};

export default JoinBBPS;