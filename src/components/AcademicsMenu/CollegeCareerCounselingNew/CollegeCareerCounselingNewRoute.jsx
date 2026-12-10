import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import assessmentPolicyBanner from '../../../assets/images/assessmentPolicyBanner.webp';
import OurCounsellingPhilosophy from './OurCounsellingPhilosophy.jsx';
import HolisticCounsellingPolicy from './HolisticCounsellingPolicy.jsx';
import CareerExplorationInitiatives from './CareerExplorationInitiatives.jsx';
import ShapeFuture from './ShapeFuture.jsx';
import constants from '../../../services/constants.js';
import { getAllData } from '../../../services/routes.services.js';
import parse from 'html-react-parser';
const CollegeCareerCounselingNewRoute = () => {
  const [careerCounselData, setCareerCounselData] = useState(null);
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await getAllData('college-career-counseling');
          setCareerCounselData(response?.data?.[0]); 
        } catch (error) {
          console.error("API Error:", error);
        }
      };
  
      fetchData();
    }, []);
    console.log(careerCounselData);
  
  return (
    <div className={'collegeCareerCounselingNewPage ' + ' ' + AcademicsStyle.collegeCareerCounselingNewPage}>
      <InnerPageBanner
        pageBannerImg={`${constants.Image_BASE_URL}${careerCounselData?.field_upload_banner_image_counse}`}
        pageTitle={parse(careerCounselData?.title || 'College & Career Counseling')}
      />
      <OurCounsellingPhilosophy data={careerCounselData} />
      <HolisticCounsellingPolicy data={careerCounselData} />
      <CareerExplorationInitiatives data={careerCounselData} />
      <ShapeFuture data={careerCounselData} />
    </div>
      
  );
};
export default CollegeCareerCounselingNewRoute;