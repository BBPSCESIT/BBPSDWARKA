import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const HolisticDevelopment = ({ detail }) => {
  return (
    <section
      className={`${AboutStyle.holisticDevelopment} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div
          className={`text-center ${AboutStyle.titleBlock} ${CommonStyle.titleBlock}`}
        >
          <h2>{detail?.field_title_for_holistic_develop}</h2>

          {detail?.field_description_for_holistic_d &&
            parse(detail.field_description_for_holistic_d)}
        </div>

        <div className={AboutStyle.holisticItem}>
          {detail?.view_1?.map((item, index) => (
            <div className={AboutStyle.item} key={index}>
              <figure>
                <img
                  src={`${constants.Image_BASE_URL}${item.field_upload_icon_hd}`}
                  alt={item.field_title_hd.replace(/<br\s*\/?>/gi, ' ')}
                  className="img-fluid"
                />
              </figure>

              <div>
                {parse(item.field_title_hd || '')}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HolisticDevelopment;