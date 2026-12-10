import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AdmissionStyle from '../../Style/AdmissionStyle.module.css';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const AcademicExcellenceNew = ({ details }) => {
  const data = details;

  if (!data) return null;

  return (
    <section
      className={`admissionExcellence ${AdmissionStyle.admissionExcellence} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div className="row">
          <div className="col-lg-7">
            <div className={AdmissionStyle.contentBlock}>
              <div
                className={`text-start ${CommonStyle.titleBlock} ${AdmissionStyle.titleBlock}`}
              >
                <figure className={AdmissionStyle.imgBlock}>
                  <img
                    src={`${constants.Image_BASE_URL}${data.field_upload_image_achievers}`} 
                    alt="Achievers"
                    className="img-fluid"
                  />
                </figure>

                <div
                  className="textGreen"
                  dangerouslySetInnerHTML={{
                    __html: data.field_quote_achievers,
                  }}
                />

                <div
                  dangerouslySetInnerHTML={{
                    __html: data.body,
                  }}
                />

                <div className="pt-3">
                  <Link
                    to={data.field_url_achievers || '#'}
                    className={`${AdmissionStyle.admissioButtonLine} ${CommonStyle.buttonLine}`}
                  >
                    <span>{data.field_url_text_achievers}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            {data.view?.map((item, index) => (
              <div
                key={index}
                className={BeyondAcademicsStyle.achieversImgBlock}
              >
                <img
                  src={`${constants.Image_BASE_URL}${item.field_upload_image_achievers}`}
                  alt={item.field_title_achievers}
                  className="img-fluid w-100"
                />

                <div className={BeyondAcademicsStyle.contentBlock}>
                  <h3>{parse(item.field_title_achievers)}</h3>

                  <div
                    dangerouslySetInnerHTML={{
                      __html: item.field_description_achievers,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AcademicExcellenceNew;