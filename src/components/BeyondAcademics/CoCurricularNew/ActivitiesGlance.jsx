import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const ActivitiesGlance = ({ detail }) => {

  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1200 },
      items: 4,
    },

    tablet: {
      breakpoint: { max: 1199, min: 992 },
      items: 4,
    },

    smallTablet: {
      breakpoint: { max: 991, min: 576 },
      items: 2,
    },

    mobile: {
      breakpoint: { max: 575, min: 0 },
      items: 1,
    },
  };

  return (
    <section
      className={`${BeyondAcademicsStyle.activitiesGlance} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">

        <div
          className={`text-start ${CommonStyle.titleBlock} ${BeyondAcademicsStyle.titleBlock}`}
        >
          <h2 className="textBlack">
            {detail?.field_title_for_activities_detai}
          </h2>

          {detail?.field_description_activities &&
            parse(detail.field_description_activities)}
        </div>

       <div  className={`activitiesGlanceOwlContainer ${BeyondAcademicsStyle.activitiesGlanceOwlContainer}`}>
  {detail?.view?.length > 0 && (
    <Carousel
      responsive={responsive}
      infinite={true}
      autoPlay={true}
      arrows={true}
    >
      {detail.view.map((item, index) => (
        <div
          key={index}
          className={BeyondAcademicsStyle.activitiesGlanceItem}
        >
          <figure>
            <img
              src={`${constants.Image_BASE_URL}${item.field_upload_image_co_curricular}`}
              alt={item.field_title_co_curricular}
              className="w-100 img-fluid"
            />
            <h3>{item.field_title_co_curricular}</h3>
          </figure>
        </div>
      ))}
    </Carousel>
  )}
</div>

      </Container>
    </section>
  );
};

export default ActivitiesGlance;