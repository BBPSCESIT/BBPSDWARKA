import React, { useState, useEffect } from 'react';
import CareerStyle from '../../Style/CareerStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import careerBanner from "../../../assets/images/careerBanner.webp";
import CareerForm from './CareerForm';

const CareerApplyRoute = () => { 
  return (
    <div className={'careerPage  ' + CareerStyle.careerPage}>
      <InnerPageBanner pageBannerImg={careerBanner} pageTitle='Career' />
      <CareerForm />
    </div>
    );
};
export default CareerApplyRoute;