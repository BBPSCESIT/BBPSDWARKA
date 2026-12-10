import React, { useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import coCurricularBg from "../../../assets/images/co-curricularBg.jpg"; 
import { Link } from 'react-router-dom';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const CoCurricularActivities = ({data}) => {
  
  if (!data) return null;

   // 1️⃣ Title
  const title = data.field_title_beyond || "Co-Curricular Activities";

  // 2️⃣ Description (HTML)
  const description = data.field_description_beyond
    ? parse(data.field_description_beyond)
    : null;

  let bgImage = coCurricularBg;

  if (data?.field_upload_image_beyond) {
    const match = data.field_upload_image_beyond.match(/src="([^"]+)"/);
    if (match?.[1]) {
      bgImage = constants.Image_BASE_URL + match[1];
    }
  }
  return (
    <section className={'coCurricularBlock ' + BeyondAcademicsStyle.coCurricularBlock} style={{ backgroundImage: `url(${(bgImage)})` }}>
      <div className={BeyondAcademicsStyle.content}>
        <h3 className='f40'>{title}</h3>
       {description}
        
        {/* Button */}
        {data?.field_url_text_beyond && (
          <div className={'text-start ' + CommonStyle.actionBottom}>
            <Link
              to={data?.field_url_beyond || "/co-curricular-activities"}
              className={'btn ' + CommonStyle.buttonLine}
            >
              <span>{data.field_url_text_beyond}</span>
            </Link>
          </div>
        )}

      
      </div> 
    </section>
    );
};
export default CoCurricularActivities;