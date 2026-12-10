import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import contactSports from '../../../assets/images/contactSports.png';

const ReadyStartJourney = ({details,data}) => {
  return (

    <section className={`${AcademicsStyle.haveQuestions} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
          {/*   <h2>Ready to Start Your Journey?</h2>
            <p>Registration for academic session 2024-25 clubs is now open. Find your passion, build your skills, and make lifelong memories.</p>
        </div>    
          <div className={'text-center ' + CommonStyle.actionBottom + ' ' + AcademicsStyle.actionhaveQuestions}>
            <Link to='' className={'btn ' + CommonStyle.buttonLine}>
                <span>Join a Club Now</span>
            </Link>
            <Link to='' className={'btn ' + CommonStyle.buttonLine}>
                <span>Download Prospectus</span>
            </Link>*/}
                 {details}
          </div> 
       <div className={'text-center ' + CommonStyle.actionBottom + ' ' + AcademicsStyle.actionhaveQuestions}>
                     {data?.view_3?.map((item, index) => {
                      const text = item.field_url_text_action;
          
                      return item.field_url_action ? (
                        <Link
                          key={index}
                          to={item.field_url_action}
                          className={`btn ${CommonStyle.buttonLine}`}
                        >
                          <span>{text}</span>
                        </Link>
                      ) : (
                         <Link
                          key={index}
                          to={item.field_upload_file_action ? `${constants.Image_BASE_URL}${item.field_upload_file_action}` : '#'}
                          className={`btn ${CommonStyle.buttonLine}`}
                        >
                          <span>{text}</span>
                       </Link>
                      );
                    })}
                      </div>
      </Container>
    </section>
  );
};

export default ReadyStartJourney;