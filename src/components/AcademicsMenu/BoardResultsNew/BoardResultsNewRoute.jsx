import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";
import academicCalendar from '../../../assets/images/academicCalendar_banner.jpg';
import BoardResults from './BoardResults.jsx';
import ResultsTab from './ResultsTab.jsx';
import constants from '../../../services/constants.js';
import { getAllData } from '../../../services/routes.services.js';

const BoardResultsNewRoute = () => {
  const [resultsData, setResultsData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllData('board-results');
        setResultsData(response?.data?.[0]); 
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchData();
  }, []);
  console.log("Board Results Data:", resultsData);
  return (
    <div className={'boardResultsNewPage ' + ' ' + AboutStyle.boardResultsNewPage}>
      <InnerPageBanner
        pageBannerImg={`${constants.Image_BASE_URL}${resultsData?.field_upload_banner_image_result}`}
        pageTitle={resultsData?.title || 'Board Results'}
      />
      <BoardResults data={resultsData} />
      <ResultsTab data={resultsData} />
    </div>
    );
};
export default BoardResultsNewRoute;