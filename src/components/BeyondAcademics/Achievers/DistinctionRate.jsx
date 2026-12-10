import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import achieversIcon1 from '../../../assets/images/achieversIcon1.png';
import achieversIcon2 from '../../../assets/images/achieversIcon2.png';
import achieversIcon3 from '../../../assets/images/achieversIcon3.png';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const DistinctionRate = ({ details }) => {
  return (

    <section className={`${AboutStyle.holisticDevelopment} ${AboutStyle.distinctionRate}`}>
      <Container className="containerBoxed">
        <div className={`${AboutStyle.holisticItem}`}>
          {details?.view_1.map((item, index) => (
            <div key={index} className={AboutStyle.item}>
              <figure>
                <img
                  src={`${constants.Image_BASE_URL}${item.field_upload_icon_bottom_section}`}
                  alt={item.field_title_bottom_section}
                  className="img-fluid"
                />
              </figure>

              {parse(item.field_title_bottom_section)}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default DistinctionRate;