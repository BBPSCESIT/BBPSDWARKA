import React, { useState, useRef } from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import resultStudent from '../../../assets/images/resultStudent.jpg';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';
const ResultsTab = ({ data }) => {
  const yearResultData = data?.view_1 || [];
  const years = yearResultData.map((item) => item.field_year);
 
  const [activeYear, setActiveYear] = useState(2025);
  const selectedYearData = yearResultData.find(
    (item) => item.field_year === activeYear
  );
  const tabsRef = useRef(null);

  const scrollLeft = () => {
    tabsRef.current?.scrollBy({
      left: -300,
      behavior: 'smooth',
    });
  };

  const scrollRight = () => {
    tabsRef.current?.scrollBy({
      left: 300,
      behavior: 'smooth',
    });
  };

  return (
    <div className={`${AboutStyle.resultsTab} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={AboutStyle.imgBlock}>
          <div className={`text-center ${AboutStyle.titleBlock} ${CommonStyle.titleBlock}`}>
            <h2 className="textWhite mb-0">{data?.field_subtitle_board}</h2>
          </div>
          <figure>
            <img
              src={`${constants.Image_BASE_URL}${data?.field_upload_image_results || ''}`}
              alt="Result Student"
              className="w-100"
            />
          </figure>

          <div className={AboutStyle.resultsSection}>
            {/* Tabs + Arrows */}
            <div className={AboutStyle.tabsWrapper}>

              <div
                className={AboutStyle.yearTabs}
                ref={tabsRef}
              >
              {years.map((year) => (
                <button
                  key={year}
                  className={`${AboutStyle.yearTab} ${
                    activeYear === year ? AboutStyle.active : ''
                  }`}
                  onClick={() => setActiveYear(year)}
                >
                  Year:{year}
                </button>
              ))}
              </div>

              <button
                className={AboutStyle.arrowBtn}
                onClick={scrollLeft}
              >
                <FaArrowLeft />
              </button>
              <button
                className={AboutStyle.arrowBtn}
                onClick={scrollRight}
              >
                <FaArrowRight />
              </button>
            </div>

            <hr className={AboutStyle.divider} />

            <div className={AboutStyle.resultsContent}>
              {selectedYearData && (
                <>
                  <div className={AboutStyle.resultColumn}>
                    <h2>CBSE X {activeYear}</h2>
                    <span className={AboutStyle.headingLine}></span>

                    <div className={AboutStyle.resultItemList}>
                      <div className={AboutStyle.resultItem}>
                        {parse(selectedYearData?.view?.[0]?.field_cbse_x || '')}
                      </div>
                    </div>
                  </div>

                  <div className={AboutStyle.verticalDivider}></div>

                  <div className={AboutStyle.resultColumn}>
                    <h2>CBSE XII {activeYear}</h2>
                    <span className={AboutStyle.headingLine}></span>

                    <div className={AboutStyle.resultItemList}>
                      <div className={AboutStyle.resultItem}>
                        {parse(selectedYearData?.view?.[0]?.field_cbse_xii || '')}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      </Container>
    </div>
  );
};

export default ResultsTab;