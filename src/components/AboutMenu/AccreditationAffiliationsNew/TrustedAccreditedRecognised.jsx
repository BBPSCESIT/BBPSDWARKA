import React from 'react';
import parse from 'html-react-parser';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants';

const TrustedAccreditedRecognised = ({ data }) => {
  const page = Array.isArray(data) ? data[0] : data;

  return (
    <section
      className={`${AboutStyle.trustedAccreditedRecognised} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div
          className={`text-center ${CommonStyle.titleBlock} ${AboutStyle.titleBlock}`}
        >
          <h2 className="textBlack">
            {page?.field_title_for_first_section}
          </h2>

          <div>
            {page?.field_description_for_first_sect &&
              parse(page.field_description_for_first_sect)}
          </div>
        </div>

        <div className="row justify-content-center">
          {page?.view?.map((item, index) => (
            <div
              className="col-xl-3 col-lg-4 col-md-6"
              key={index}
            >
              <div className={AboutStyle.item}>
                <img
                  src={`${constants.Image_BASE_URL}${item.field_upload_icon_accredited}`}
                  alt={item.field_title_accredited}
                  className="img-fluid"
                />

                <h3>{item.field_title_accredited}</h3>

                <div>
                  {item.field_decription_accredited &&
                    parse(item.field_decription_accredited)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TrustedAccreditedRecognised;