import React from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import parse from "html-react-parser";
import constants from '../../../services/constants.js';

const StateArtInfrastructure = ({ title, description, subTitle, items, footerTitle }) => {

  const smoothScroll = () => {
    window.scroll({
      top: 0,
      left: 0,
    });
  };

  if (!items?.length) return null;

  return (
    <section
      className={
        'whiteBg stateArtBlock ' +
        AboutStyle.stateArtBlock +
        ' ' +
        CommonStyle.spaceTB
      }
    >
      <Container className={'containerBoxed'}>

        {/* Title Block */}
        <div
          className={
            'text-center ' +
            CommonStyle.titleBlock +
            ' ' +
            AboutStyle.titleBlock
          }
        >
          <h2 className='textBlack'>
            {title}
          </h2>

          {description && <div>{parse(description)}</div>}

          <h3>{subTitle}</h3>
        </div>

        {/* Cards */}
        <div className={AboutStyle.artCardBlock}>
          <div className='row justify-content-center'>
            {items.map((item, index) => (
              <div className="col-xl-4 col-md-6" key={index}>
                <div
                  className={AboutStyle.artCard}
                >
                  <img
                    src={constants.Image_BASE_URL+""+item.field_upload_image_infrastructur}
                    alt={item.field_title_infrastructure}
                    className='img-fluid w-100'
                  />
                  <div className={AboutStyle.content}>
                    <h4>{item.field_title_infrastructure}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Line */}
          <h5>{footerTitle}</h5>
        </div>

      </Container>
    </section>
  );
};

export default StateArtInfrastructure;
