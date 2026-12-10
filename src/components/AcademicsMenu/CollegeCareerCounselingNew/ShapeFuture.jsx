import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
const ShapeFuture = ({ data }) => {
  return (

    <section className={`${AcademicsStyle.haveQuestions} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            <h2>{parse(data?.field_title_for_career_readiness || 'Career Readiness Programmes Career Readiness Programmes')}</h2>
            {parse(data?.field_description_for_career_rea || '')}
        </div>    
          {/* <div className={'text-center ' + CommonStyle.actionBottom + ' ' + AcademicsStyle.actionhaveQuestions}>
              <Link to='' className={'btn ' + CommonStyle.buttonLine}>
                  <span>Book A Session</span>
              </Link>
              <Link to='' className={'btn ' + CommonStyle.buttonLine}>
                  <span>Careers Fields</span>
              </Link>
          </div> */}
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

export default ShapeFuture;