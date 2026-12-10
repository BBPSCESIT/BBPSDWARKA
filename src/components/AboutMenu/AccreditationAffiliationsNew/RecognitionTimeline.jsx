import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from "../../../services/constants.js";
import parse from 'html-react-parser';

const RecognitionTimeline = ({ data }) => {
  const pageData = Array.isArray(data) ? data[0] : data;

  const timelineData = pageData?.view_2 || [];

  return (
    <section className={`${AboutStyle.recognitionTimeline} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">

        <div
          className={`text-center ${CommonStyle.titleBlock} ${AboutStyle.titleBlock}`}
        >
          <h2 className="textBlack">
            {pageData?.field_title_for_third_section_ac}
          </h2>

          <div>
            {typeof pageData?.field_description_for_third_aff === "string"
              ? parse(pageData.field_description_for_third_aff)
              : ""}
          </div>
        </div>

        <div className={AboutStyle.recognitionTimelineCenter} style={{ backgroundImage: `url(${(constants.Image_BASE_URL + pageData?.field_upload_bg_image_for_third)})` }}>
          <div className="recognitionTimelineContent">

            {/* First Item (Top Section) */}
            {timelineData.length > 0 && (
              <div className="timeline-top">
                <div className="year">
                  {timelineData[0]?.field_title_timeline}
                </div>

                <h3>
                  {typeof timelineData[0]?.field_short_description_timeline ===
                  "string"
                    ? parse(
                        timelineData[0].field_short_description_timeline
                      )
                    : ""}
                </h3>

                <div>
                  {typeof timelineData[0]?.field_description_timeline ===
                  "string"
                    ? parse(timelineData[0].field_description_timeline)
                    : ""}
                </div>
              </div>
            )}

            {/* Remaining Timeline Items */}
            <div className="timelineList">
              {timelineData.slice(1).map((item, index) => (
                <div className="timeline" key={index}>
                  <div className="year">
                    {item.field_title_timeline}
                  </div>

                  <h3>
                    {typeof item.field_short_description_timeline === "string"
                      ? parse(item.field_short_description_timeline)
                      : ""}
                  </h3>

                  <div>
                    {typeof item.field_description_timeline === "string"
                      ? parse(item.field_description_timeline)
                      : ""}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </Container>
    </section>
  );
};

export default RecognitionTimeline;