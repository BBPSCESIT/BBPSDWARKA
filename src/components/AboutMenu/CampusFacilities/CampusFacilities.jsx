import React from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import parse from "html-react-parser";
import constants from '../../../services/constants.js';

const CampusFacilities = ({ title, subTitle, description, images }) => {

  if (!description) return null;

  return (
    <section
      className={
        'lightGraySecBg campusFacilitiesBlock ' +
        AboutStyle.campusFacilitiesBlock +
        ' ' +
        CommonStyle.smallBannerBlock
      }
    >
      <Container className={'containerBoxed'}>
        <div className={'whiteBg ' + CommonStyle.centerBlock}>

          <div className={'text-center ' + CommonStyle.titleBlock}>
            <h2 className='textBlack'>{parse(title)}</h2>
          </div>

          <div className='row align-items-center'>
            {/* Content */}
            <div className="col-lg-7">
              <div className={AboutStyle.campusContent}>
                <h3 className='f40 textGreen'>{subTitle}</h3>
                {parse(description)}
              </div>
            </div>

            {/* Images */}
            <div className="col-lg-5">
              <div className='row'>
                {images?.map((item, index) => (
                  <div
                    className={index === 0 ? "col-lg-12" : "col-md-6"}
                    key={index}
                  >
                    <figure className={AboutStyle.imgBlock}>
                      <img
                        src={constants.Image_BASE_URL+""+item.field_upload_image_facilities}
                        alt={title}
                        className='img-fluid'
                      />
                    </figure>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default CampusFacilities;
