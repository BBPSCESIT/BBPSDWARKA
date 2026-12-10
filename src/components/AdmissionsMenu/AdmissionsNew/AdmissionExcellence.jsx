import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AdmissionStyle from '../../Style/AdmissionStyle.module.css';
import Container from 'react-bootstrap/Container';
import redNotice from '../../../assets/images/redNotice.png';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const AdmissionExcellence = ({ details }) => {
 console.log("AdmissionExcellence details:", details);

  const pageData = details || {};
  const admissionSteps = pageData?.view || [];

  return (
    <>
      <section
        className={`admissionExcellence ${AdmissionStyle.admissionExcellence} ${CommonStyle.spaceTB}`}
      >
        <Container className="containerBoxed">
          <div className="row">
            {/* Left Section */}
            <div className="col-lg-7">
              <div className={AdmissionStyle.contentBlock}>
                <div
                  className={`text-start ${CommonStyle.titleBlock} ${AdmissionStyle.titleBlock}`}
                >
                  <h2 className="textBlack">
                    {pageData?.field_sub_title_admissions}
                  </h2>

                  <figure className={AdmissionStyle.imgBlock}>
                    <img
                      src={`${constants.Image_BASE_URL}${pageData?.field_upload_image_admissions}`}
                      alt={pageData?.field_sub_title_admissions || ''}
                      className="img-fluid"
                    />
                  </figure>

                  {parse(pageData?.body || '')}

                  {pageData?.field_note_admissions && (
                    <div className="note">
                      "{pageData.field_note_admissions}"
                    </div>
                  )}
                </div>
              </div>
              
              {/* Notice */}
              <div className={AdmissionStyle.redNotice}>
                <img
                  src={redNotice}
                  alt="Notice"
                  className="img-fluid"
                />

                <div>
                  <strong>Notice:</strong>{' '}
                  {parse(pageData?.field_notice_admission || '')}
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="col-lg-5">
              <div className={AdmissionStyle.admissionProcessNew}>
                <h3>Admission Process</h3>

                <ul>
                  {admissionSteps?.map((item, index) => (
                    <li key={index}>
                      <figure className={AdmissionStyle.imgBlock}>
                        <img
                          src={`${constants.Image_BASE_URL}${item?.field_upload_image_admissions}`}
                          alt={item?.field_title_admissions || ''}
                          className="img-fluid"
                        />
                      </figure>

                      <div className={AdmissionStyle.content}>
                        <h4>{item?.field_title_admissions}</h4>
                        {parse(item?.field_description_admissions || '')}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Have a Question */}
              {pageData?.field_have_a_question && (
                <div className={AdmissionStyle.haveQuestions}>
                  {parse(pageData.field_have_a_question)}
                </div>
              )}

            </div>
          </div>
        </Container>
      </section>

      {/* Important Notice */}
      {pageData?.field_important_notice_admission && (
        <section className={AdmissionStyle.importantNotice}>
          <Container className="containerBoxed">
            {parse(pageData.field_important_notice_admission)}
          </Container>
        </section>
      )}
    </>
  );
};

export default AdmissionExcellence;