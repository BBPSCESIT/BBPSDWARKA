import React, { useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import Container from 'react-bootstrap/Container';
import boardingLifeBanner from "../../../assets/images/boardingLifeBanner.webp";
import { Link } from 'react-router-dom';
import { FaDownload } from "react-icons/fa";

const WorkshopsRoute = () => {
  return (
    <div className={'circularPage ' + BeyondAcademicsStyle.circularPage}>
      <InnerPageBanner
        pageBannerImg={boardingLifeBanner}
        pageTitle='Workshops and Camps'
      />

      <section className={'lightGrayBg circularList ' + BeyondAcademicsStyle.circularList + ' ' + CommonStyle.spaceTB}>
        <Container className="containerBoxed">
          <div className={'whiteBg ' + BeyondAcademicsStyle.circularCenterBlock}>
            <div className="row topFilter">
              <div className="col-md-6">
                  <div className={`text-start ${CommonStyle.titleBlock}`}>
                    <h2 className="textBlack">Workshops and Camps</h2>
                  </div>
              </div>
              <div className="col-md-6">
                <div className={CommonStyle.filterSelect}>
                  <select name="month" id="month" className="form-select">
                    <option value="">Select Month</option>
                    <option value="1">January</option>
                    <option value="2">February</option>
                    <option value="3">March</option>
                    <option value="4">April</option>
                    <option value="5">May</option>
                    <option value="6">June</option>
                    <option value="7">July</option>
                    <option value="8">August</option>
                    <option value="9">September</option>
                    <option value="10">October</option>
                    <option value="11">November</option>
                    <option value="12">December</option>
                  </select>
                  <select name="year" id="year" className="form-select">
                    <option value="Select">Select Year</option>  
                    <option value="2021">2021</option>
                    <option value="2022">2022</option>
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="table-responsive tabeTheme">
              <table className="table table-bordered">
                  <thead>
                      <tr>
                          <th className="nowrap">SL No.</th>
                          <th>Detail</th>
                          <th>Download</th>
                      </tr>
                  </thead>
                  <tbody>
                      <tr>
                          <td>1</td>
                          <td>RIGHT TO INFORMATION ACT, 2005 (RTI ACT) WEBINAR REPORT</td>
                          <td><a href="" target="_blank">View</a></td>
                      </tr>
                      <tr>
                          <td>2</td>
                          <td>REPORT ON TWO-DAY TRAINING SESSION AT BBPS PUSA ROAD</td>
                          <td><a href="" target="_blank">View</a></td>
                      </tr>
                      <tr>
                          <td>3</td>
                          <td>WORKSHOP ON EFFECTIVE QUESTIONING SKILLS IN THE CLASSROOM AND COMPETENCY</td>
                          <td><a href="" target="_blank">View</a></td>
                      </tr>
                      <tr>
                          <td>4</td>
                          <td>WORKSHOP ON DESIGN, THINKING AND INNOVATION</td>
                          <td><a href="" target="_blank">View</a></td>
                      </tr>
                      <tr>
                          <td>5</td>
                          <td>REPORT ON WORKSHOP: GOAL SETTING 2026-2027 (ALIGNING INDIVIDUAL IMPACT WITH INSTITUTIONAL VISION)</td>
                          <td><a href="" target="_blank">View</a></td>
                      </tr>
                      <tr>
                          <td>6</td>
                          <td>WORKSHOP ON SHIN PROGRAM -CLASSES I-V (2026-27)</td>
                          <td><a href="" target="_blank">View</a></td>
                      </tr>
                  </tbody>
              </table>
          </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default WorkshopsRoute;
