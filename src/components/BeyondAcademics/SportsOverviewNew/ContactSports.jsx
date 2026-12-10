import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import contactSports from '../../../assets/images/contactSports.png';

const ContactSports = ({ details, data }) => {
  return (

    <section className={`${AcademicsStyle.haveQuestions} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            {/* <h2><img  src={contactSports} alt="Contact" className="img-fluid" /> Contact Sports Department: +91 011-12345678</h2>
        </div>    
          <div className={'text-center ' + CommonStyle.actionBottom + ' ' + AcademicsStyle.actionhaveQuestions}>
            <Link to='' className={'btn ' + CommonStyle.buttonLine}>
                <span>Inquire About Sports</span>
            </Link>
            <Link to='' className={'btn ' + CommonStyle.buttonLine}>
                <span>Meet Our Coaches</span>
            </Link> */}
            {details }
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

export default ContactSports;