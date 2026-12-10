import React from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';

const SchoolGlanceList = ({data,title}) => { 
if(!data) {
  return null; // or a loading spinner, or some placeholder content
} 
  return (
    <section className={'whiteBg schoolGlanceList ' + AboutStyle.schoolGlanceList + ' ' + CommonStyle.spaceTB}> 
      <Container className={'containerBoxed'}>
        {/* <div className={'whiteBg ' + AboutStyle.schoolGlancewhiteBg}> */}
          <div className={'text-center ' + CommonStyle.titleBlock}>
            <h2 className='textBlack'>{title}</h2>
          </div> 
          <div className={'schoolGlanceGroup ' + AboutStyle.schoolGlanceGroup}>
            <div className="row justify-content-center">
              {data?.map((item, index) => (
                    
              <div className="col-xl-3 col-lg-4 col-md-6" key={index}>
                <div className={AboutStyle.item}>
                  <figure className={AboutStyle.itemBg}>
                    <img src={`${constants.Image_BASE_URL}${item?.field_upload_icon_glance}`} alt="" className='img-fluid' />
                  </figure>
                  <div className={AboutStyle.itemContent}>
                    <h3>{item?.field_title_glance ? parse(item.field_title_glance) : ''}</h3>
                    {item?.field_description ? parse(item.field_description) : ''}
                  </div>
                </div>
              </div>
              ))}
             
            </div>
          </div>
        {/* </div> */}
      </Container>
    </section>
  );
};
export default SchoolGlanceList;