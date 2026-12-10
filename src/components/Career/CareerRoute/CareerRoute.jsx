import React, { useState, useEffect } from 'react';
import CareerStyle from '../../Style/CareerStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import careerBanner from "../../../assets/images/careerBanner.webp"; 
import CareerList from './CareerList';

const CareerRoute = () => { 
  return (
    <div className={'careerPage  ' + CareerStyle.careerPage}>
      <InnerPageBanner pageBannerImg={careerBanner} pageTitle='Career' />
      <CareerList />
    </div>
    );
};
export default CareerRoute;