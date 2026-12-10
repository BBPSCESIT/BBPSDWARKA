import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from "../../../services/constants.js";
import parse from 'html-react-parser';

const OurAffiliations = ({ data }) => {
  const pageData = Array.isArray(data) ? data[0] : data;

  return (
    <section className={`${AboutStyle.ourAffiliations} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div
          className={`text-center ${CommonStyle.titleBlock} ${AboutStyle.titleBlock}`}
        >
          <h2 className="textBlack">
            {pageData?.field_title_for_second_section_a}
          </h2>

          <div>
            {typeof pageData?.field_description_for_second_a === "string"
              ? parse(pageData.field_description_for_second_a)
              : ""}
          </div>
        </div>

        <div className="row justify-content-center">
          {pageData?.view_1?.map((item, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className={AboutStyle.item}>
                <figure>
                  <img
                    src={`${constants.Image_BASE_URL}${item.field_upload_logo_accreditation}`}
                    alt={item.field_title_affiliations}
                    className="img-fluid"
                  />
                </figure>

                <h3>{item.field_title_affiliations}</h3>

                <div>
                  {typeof item?.field_description_affiliations === "string"
                    ? parse(item.field_description_affiliations)
                    : ""}
                </div>

                {/* Optional Label */}
                <div className={AboutStyle.label}>
                  {typeof item?.field_url_text_affiliations === "string"
                    ? parse(item.field_url_text_affiliations)
                    : ""}
                 
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default OurAffiliations;