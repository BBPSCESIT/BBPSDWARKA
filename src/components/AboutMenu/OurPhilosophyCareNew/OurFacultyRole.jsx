import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import ourFacultyRoleNew from '../../../assets/images/ourFacultyRoleNew.jpg';
import studentWellBeing from '../../../assets/images/studentWellBeing.png';
import academicAspirations from '../../../assets/images/academicAspirations.png';
import holisticGrowthDevelopment from '../../../assets/images/holisticGrowthDevelopment.png';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
  
const OurFacultyRole = ({ facultytitle, facultydesc, faculttogether, facultydeatils, facultyimg }) => {
  return (

    <section className={`${AboutStyle.ourFacultyRole} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={'row'}>
            <div className={'col-lg-7'}> 
                <div className={AboutStyle.contentBlock}>
                  <div className={AboutStyle.contentBlockInner}>
                      <div className={`text-start ${CommonStyle.titleBlock} ${AboutStyle.titleBlock}`}>
                          <h2 className="textBlack">{facultytitle || "Our Faculty’s Role"}</h2>
                          <p>{facultydesc }</p>
                          <div className={AboutStyle.highlightItem}>
                            {facultydeatils?.length > 0 && facultydeatils.map((item, index) => (
                              <div className={AboutStyle.item} key={index}>
                                <div className={AboutStyle.icon}>
                                  <img src={constants.Image_BASE_URL + item.field_upload_icon_faculty} alt={item.field_title_faculty} className='img-fluid' />
                                </div>
                                {item.field_title_faculty && <strong>{item.field_title_faculty}</strong>}
                                {parse(item.field_description_faculty)}
                              </div>
                              ))}
                              
                          </div>
                          {faculttogether}
                      </div>
                  </div>
                </div>
            </div>
            <div className={'col-lg-5'}> 
                <figure className={AboutStyle.imgBlock}>
                    <img
                    src={facultyimg}
                    alt="Rooted in compassion"
                    className="img-fluid"
                    />
                </figure>
            </div>
        </div>
      </Container>
    </section>
  );
};

export default OurFacultyRole;