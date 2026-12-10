import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import keyAreas1 from '../../../assets/images/keyAreas1.jpg';
import keyAreas2 from '../../../assets/images/keyAreas2.jpg';
import keyAreas3 from '../../../assets/images/keyAreas3.jpg';
import keyAreas4 from '../../../assets/images/keyAreas4.jpg';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const KeyAreasFocus = ({ keytitle, keydesc, keydetail }) => {
  return (

    <section className={`${AcademicsStyle.careerExplorationInitiatives} ${AcademicsStyle.keyAreasFocus} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-start ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
            <h2 className="textBlack">{keytitle }</h2>
            
            <p>{keydesc}</p>
        </div>
        <div className={'row'}>
            {keydetail?.length > 0 && keydetail.map((item, index) => (
            <div className={'col-lg-3 col-md-6 col-sm-12'}> 
                <div className={AcademicsStyle.itemBlock}>
                    <figure className={AcademicsStyle.imgBlock}>
                        <img  src={`${constants.Image_BASE_URL}${item?.field_upload_image_key_areas}`} alt="Core Scholastic Excellence" className="img-fluid" />
                    </figure>
                    <div className={AcademicsStyle.contentBlock}>
                        <h3>{parse(item?.field_title_key_areas)}</h3>
                       {parse(item?.field_description_key_areas)} 
                    </div>
                </div>
            </div>
            ))}
        </div>
      </Container>
    </section>
  );
};

export default KeyAreasFocus;