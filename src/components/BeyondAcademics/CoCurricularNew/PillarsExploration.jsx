import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const PillarsExploration = ({ detail }) => {
  return (
    <section className={`${BeyondAcademicsStyle.pillarsExploration} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">

        <div className={`text-center ${CommonStyle.titleBlock} ${BeyondAcademicsStyle.titleBlock}`}>
          <h2 className="textBlack">
            {detail?.field_title_exploration}
          </h2>

          {detail?.field_description_exploration &&
            parse(detail.field_description_exploration)}
        </div>

        <div className="row">
          {detail?.view_2?.map((item, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className={BeyondAcademicsStyle.imgBlock}>
                <img
                  src={`${constants.Image_BASE_URL}${item.field_upload_image_explorations}`}
                  alt={item.field_title_explorations}
                  className="img-fluid w-100"
                />

                <div className={BeyondAcademicsStyle.contentBlock}>
                  <h3>{item.field_title_explorations}</h3>

                  <h4>{item.field_subtitle_explorations}</h4>

                  {item.field_description_explorations &&
                    parse(item.field_description_explorations)}
                </div>
              </div>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default PillarsExploration;