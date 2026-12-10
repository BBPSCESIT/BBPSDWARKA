import React, { useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import constants from "../../../services/constants.js";   
import parse from 'html-react-parser';

const CampusAccess = ({data}) => {
  const vistorBg = `${constants.Image_BASE_URL}${data?.[2]?.field_upload_image_rules_regulat}`;
  return (
   <section className={'coCurricularBlock ' + BeyondAcademicsStyle.coCurricularBlock} style={{ backgroundImage: `url(${(vistorBg)})` }}>
     {data?.[2] && (
      <div className={BeyondAcademicsStyle.content}>
          <h3>{data?.[2]?.field_title_rules_regulations && parse(data?.[2]?.field_title_rules_regulations)}</h3>
          {data?.[2]?.field_description_rules_regulati && parse(data?.[2]?.field_description_rules_regulati)}
      </div> 
       )}
    </section>
    
    );
};
export default CampusAccess;