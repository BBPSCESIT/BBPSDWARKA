import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const FacultyExcellence = ({ detail }) => {
   const bannerImage = detail?.field_upload_image_faculty
    ? `${constants?.Image_BASE_URL}${detail.field_upload_image_faculty}`
    : '';

  return (

    <section className={`${AcademicsStyle.foundationEvalution} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={'row align-items-center'}>
            <div className={'col-lg-6'}> 
                <figure className={AcademicsStyle.imgBlock}>
                  {bannerImage && (
                <img
                  src={bannerImage}
                  alt={detail?.field_subtitle_faculty || 'Faculty Excellence'}
                  className="img-fluid"
                />
              )}
                    
                </figure>
            </div>
            <div className={'col-lg-6'}> 
                <div className={AcademicsStyle.contentBlock}>
                    <div className={`text-start ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
                        <h2 className="textBlack"> {detail?.field_subtitle_faculty && parse(detail.field_subtitle_faculty)}</h2>
            
                         {detail?.field_description_faculty_excell &&
                  parse(detail.field_description_faculty_excell)}
                    </div>
                </div>
            </div>
        </div>
      </Container>
    </section>
  );
};

export default FacultyExcellence;