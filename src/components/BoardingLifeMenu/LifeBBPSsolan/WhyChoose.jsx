import React, { useState, useEffect } from 'react';
import AdmissionStyle from '../../Style/AdmissionStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css'; 
import whyChoose from "../../../assets/images/whyChoose.jpg";

const WhyChoose = ({title, desc, bgimage}) => {
   
    return ( 
    <section className={'admissionProcess ' + AdmissionStyle.admissionProcess} style={{ backgroundImage: `url(${bgimage})` }}>
      <div className={AdmissionStyle.content}>
        <h3 className="f40">{title} </h3>
        {desc && <div className={CommonStyle.commonDesc}>{desc}</div>}
        
      </div> 
    </section>
    );
};
export default WhyChoose;