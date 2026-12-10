import React from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import parse from "html-react-parser";
import constants from '../../../services/constants.js';
const InfrastructuralUpdates = ({ title, subTitle, items }) => {

  if (!items?.length) return null;

  return (
    <section
      className={
        'lightGraySecBg infrastructuralBlock ' +
        AboutStyle.infrastructuralBlock +
        ' ' +
        CommonStyle.spaceTB
      }
    >
      <Container className={'containerBoxed'}>

        {/* Title */}
        <div
          className={
            'text-center ' +
            CommonStyle.titleBlock +
            ' ' +
            AboutStyle.titleBlock
          }
        >
          <h2 className='textBlack'>{title}</h2>
          <h3 className='textGreen'>{subTitle}</h3>
        </div>

        {/* List */}
        <div className={AboutStyle.infrastructuralList}>
          {items.map((item, index) => (
            <div className={AboutStyle.infraContainer} key={index}>

              <div className={AboutStyle.imgBlock}>
                <img
                  src={constants.Image_BASE_URL+""+item.field_upload_image_update}
                  alt={item.field_title_update}
                  className='img-fluid w-100'
                />
              </div>

              <div className={AboutStyle.content}>
                <h4>{ parse(item.field_title_update)}</h4>
                {typeof item.field_details_update === "string" &&
                  parse(item.field_details_update)}
              </div>

            </div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default InfrastructuralUpdates;
