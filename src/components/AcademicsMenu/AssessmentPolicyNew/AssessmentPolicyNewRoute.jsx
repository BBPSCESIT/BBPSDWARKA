import React, { useState, useEffect } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";  
import assessmentPolicyBanner from '../../../assets/images/assessmentPolicyBanner.webp';
import FoundationEvalution from './FoundationEvalution.jsx';
import StrategicAssessmentFocus from './StrategicAssessmentFocus.jsx';
import CoScholasticDomains from './CoScholasticDomains.jsx';
import CoScholastic from './CoScholastic.jsx';
import HaveQuestions from './HaveQuestions.jsx';
import { getAllData } from '../../../services/routes.services.js';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
const AssessmentPolicyNewRoute = () => {
  const [pageData, setPageData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllData('assessment-policy');
        setPageData(response?.data?.[0]); 
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchData();
  }, []);
  
console.log("Assessment Policy Page Data:", pageData);
  return (

    <div className={'assessmentPolicyNewPage ' + ' ' + AcademicsStyle.assessmentPolicyNewPage}>
      <InnerPageBanner
        pageBannerImg={`${constants.Image_BASE_URL}${pageData?.field_upload_banner_image_assess}`}
        pageTitle={pageData?.title || 'Assessment Policy'}
      />
      <FoundationEvalution data={pageData} />
      <StrategicAssessmentFocus data={pageData} />
      {/* <CoScholasticDomains /> */}
      <CoScholastic data={pageData} />
      <HaveQuestions data={pageData} />
    </div>
    );
};
export default AssessmentPolicyNewRoute;