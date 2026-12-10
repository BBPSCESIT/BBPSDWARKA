import React, { useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import Container from 'react-bootstrap/Container';
import boardingLifeBanner from "../../../assets/images/boardingLifeBanner.webp";
import { Link } from 'react-router-dom';
import { FaDownload } from "react-icons/fa";

const WebinarsRoute = () => {
  return (
    <div className={'circularPage ' + BeyondAcademicsStyle.circularPage}>
      <InnerPageBanner
        pageBannerImg={boardingLifeBanner}
        pageTitle='Webinars'
      />

      <section className={'lightGrayBg circularList ' + BeyondAcademicsStyle.circularList + ' ' + CommonStyle.spaceTB}>
        <Container className="containerBoxed">
          <div className={`whiteBg circularCenterBlock ${BeyondAcademicsStyle.circularCenterBlock} ${BeyondAcademicsStyle.WebinarsList}`}>
             <div className="row topFilter">
                <div className="col-md-6">
                  <div className={`text-start ${CommonStyle.titleBlock}`}>
                    <h2 className="textBlack">Webinars</h2>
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
            <div className={BeyondAcademicsStyle.webinarsSection}>
              <article className={BeyondAcademicsStyle.reportCard}>
                <h3 className={BeyondAcademicsStyle.reportTitle}>Awareness Programme Against Drug Abuse</h3>

                <div className={BeyondAcademicsStyle.metaGrid}>
                  <div className={BeyondAcademicsStyle.metaItem}><strong>Date:</strong> 13 January 2026</div>
                  <div className={BeyondAcademicsStyle.metaItem}><strong>Venue:</strong> School Auditorium</div>
                  <div className={BeyondAcademicsStyle.metaItem}><strong>Organized by:</strong> Narcotics Control Bureau (NCB), Delhi</div>
                  <div className={BeyondAcademicsStyle.metaItem}><strong>Resource Person:</strong> Mr. Om Prakash</div>
                  <div className={BeyondAcademicsStyle.metaItem + ' ' + BeyondAcademicsStyle.fullWidth}><strong>Participants:</strong> Students of Classes IX & XI along with teachers</div>
                  
                  <Link to="" target="_blank" className={'btn ' + BeyondAcademicsStyle.downloadNow}>View Details</Link>
                </div>

                <div className={BeyondAcademicsStyle.reportBody}>
                  <strong>Programme Overview:</strong>
                  <p>An Awareness Programme Against Drug Abuse was successfully conducted at Bal Bharati Public School, Sector-21, Noida, as part of the Memorandum of Understanding (MoU) signed between the Narcotics Control Bureau and CBSE to combat drug abuse among students. The programme aimed at sensitising students about the growing menace of drug abuse and empowering them to make informed, responsible life choices.</p>
                  <Link to="" target="_blank" className={'btn ' + BeyondAcademicsStyle.downloadNow}>View Details</Link>
                </div>
              </article>

              <article className={BeyondAcademicsStyle.reportCard}>
                <h3 className={BeyondAcademicsStyle.reportTitle}>Understanding Autism and Inclusive Education</h3>

                <div className={BeyondAcademicsStyle.metaGrid}>
                  <div className={BeyondAcademicsStyle.metaItem}><strong>Date:</strong> 1st November 2025</div>
                  <div className={BeyondAcademicsStyle.metaItem}><strong>Venue:</strong> Auditorium – BBPS Pusa Road</div>
                  <div className={BeyondAcademicsStyle.metaItem}><strong>Organized by:</strong> CES Impact Accelerator Programme</div>
                  <div className={BeyondAcademicsStyle.metaItem}><strong>Resource Person:</strong> Mr. Rahul Kumar Agarwal</div>
                  <div className={BeyondAcademicsStyle.metaItem + ' ' + BeyondAcademicsStyle.fullWidth}><strong>Participants:</strong> Ms. Philo Maria Alexander and Ms. Neha Yadav</div>
                  
                  <Link to="" target="_blank" className={'btn ' + BeyondAcademicsStyle.downloadNow}>View Details</Link>
                </div>

                <div className={BeyondAcademicsStyle.reportBody}>
                  <strong>Programme Overview:</strong>
                  <p>Under the aegis of the CES Impact Accelerator Programme, a workshop on "Autism Rated Training" was organized at Bal Bharati Public School, Pusa Road, Delhi. The session was conducted by Mr. Rahul Kumar Agarwal, Deputy Director (Disabilities), Government of Delhi, and was designed to build awareness, sensitivity, and practical understanding of Autism Spectrum Disorder among educators.</p>
                  <Link to="" target="_blank" className={'btn ' + BeyondAcademicsStyle.downloadNow}>View Details</Link>
                </div>
              </article>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default WebinarsRoute;
