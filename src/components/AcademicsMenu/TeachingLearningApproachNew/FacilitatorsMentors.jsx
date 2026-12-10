import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const FacilitatorsMentors = ({ details }) => {
console.log("FacilitatorsMentors details:", details);
  const viewData = details?.view || [];


  return (
    <section
      className={`${AcademicsStyle.strategicAssessmentFocus} ${AcademicsStyle.facilitatorsMentors} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div className="row">

          {/* Left Block */}
          <div className={`col-lg-7 ${AcademicsStyle.leftBlock}`}>
            <div className={AcademicsStyle.contrentBlock}>
              <div className={AcademicsStyle.contrentBlockinner}>
                <img
                  src={`${constants.Image_BASE_URL}${viewData?.[0]?.field_icon_learning}`}
                  alt={viewData?.[0]?.field_title_learning || ''}
                  className="img-fluid"
                />

                <h3>
                  {parse(viewData?.[0]?.field_title_learning || '')}
                </h3>

                {parse(viewData?.[0]?.field_description_learning || '')}
              </div>
            </div>
          </div>

          {/* Right Block */}
          <div className={`col-lg-5 ${AcademicsStyle.rightBlock}`}>
            <div className={`row ${AcademicsStyle.row}`}>

              {/* Vibrant Discovery */}
              <div
                className={`col-lg-12 ${AcademicsStyle.greenBox} ${AcademicsStyle.greenBoxBg}`}
              >
                <div
                  className={AcademicsStyle.contrentBlock}
                  style={{
                    backgroundImage: `url(${constants.Image_BASE_URL}${viewData?.[1]?.field_upload_background_image})`,
                  }}
                >
                  <div>
                    <img
                      src={`${constants.Image_BASE_URL}${viewData?.[1]?.field_icon_learning}`}
                      alt={viewData?.[1]?.field_title_learning || ''}
                      className="img-fluid"
                    />

                    <h3>
                      {parse(viewData?.[1]?.field_title_learning || '')}
                    </h3>

                    {viewData?.[1]?.field_description_learning &&
                      parse(viewData?.[1]?.field_description_learning)}
                  </div>
                </div>
              </div>

              {/* Innovative Pedagogy */}
              <div
                className={`col-lg-12 ${AcademicsStyle.yellowBox}`}
              >
                <div className={AcademicsStyle.contrentBlock}>
                  <img
                    src={`${constants.Image_BASE_URL}${viewData?.[2]?.field_icon_learning}`}
                    alt={viewData?.[2]?.field_title_learning || ''}
                    className="img-fluid"
                  />

                  <h3>
                    {parse(viewData?.[2]?.field_title_learning || '')}
                  </h3>

                  {parse(viewData?.[2]?.field_description_learning || '')}
                </div>
              </div>

            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default FacilitatorsMentors;