import React, { useState, useEffect } from 'react';
import BeyondAcademicsStyle from '../../Style/BeyondAcademicsStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import Container from 'react-bootstrap/Container';
import boardingLifeBanner from "../../../assets/images/boardingLifeBanner.webp";
import { Link } from 'react-router-dom';
import { FaDownload } from "react-icons/fa";

const PublicationsRoute = () => {
  return (
    <div className={'publicationsPage ' + BeyondAcademicsStyle.publicationsPage}>
      <InnerPageBanner
        pageBannerImg={boardingLifeBanner}
        pageTitle='Publications'
      />

      <section className={'lightGrayBg publicationsList ' + BeyondAcademicsStyle.publicationsList + ' ' + CommonStyle.spaceTB}>
        <Container className="containerBoxed">
          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">Publications</h2>
            <p>The school believes in providing each and every child the opportunity to express their latest talents- be it in the field of academics, fine arts or sports. The annual school magazine Sagarika and the Newsletters, published quarterly provide a perfect platform to the students to give expression to their creative thoughts and translate their own ideas and beliefs into meaningful words. The magazine is designed and edited by the student editorial board and is a perfect opportunity for the students to gain experience in conceptualizing and editing literary works.</p>
          </div>
          <div className={'whiteBg ' + BeyondAcademicsStyle.publicationsCenterBlock}>
            <div className="row topFilter">
              <div className="col-sm-4">
              </div>
              <div className="col-sm-8">
                <div className={CommonStyle.filterSelect}>
                  <select className="form-select">
                    <option value="All">All</option>  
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
            <div className={BeyondAcademicsStyle.publicationsListGrid}>
              <div className="row">
                <div className="col-lg-4 col-sm-6">
                  <Link to='' className={BeyondAcademicsStyle.itemGrid}>
                  <figure>
                      <img
                        className="img-fluid w-100"
                        src={`https://bbpsbrijvihar.balbharati.org/wp-content/uploads/2026/05/Picture1-1.jpg`}
                        alt='SAGARIKA 2025-26'
                      />
                    </figure>
                    <div className={`${BeyondAcademicsStyle.btnGrid}`}>SAGARIKA 2025-26 <FaDownload /></div>
                  </Link>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <Link to='' className={BeyondAcademicsStyle.itemGrid}>
                  <figure>
                  <img
                      className="img-fluid w-100"
                      src={`https://bbpsbrijvihar.balbharati.org/wp-content/uploads/2026/04/Picture1-2-768x431.jpg`}
                      alt='CALENDAR 2026-27'
                    />
                  </figure>
                    <div className={`${BeyondAcademicsStyle.btnGrid}`}>CALENDAR 2026-27 <FaDownload /></div>
                  </Link>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <Link to='' className={BeyondAcademicsStyle.itemGrid}>
                  <figure>
                  <img
                      className="img-fluid w-100"
                      src={`https://bbpsbrijvihar.balbharati.org/wp-content/uploads/2026/03/EDUBOT.jpg`}
                      alt='AI NEWSLETTER - EDUBOT'
                    />
                  </figure>
                    <div className={`${BeyondAcademicsStyle.btnGrid}`}>AI NEWSLETTER - EDUBOT <FaDownload /></div>
                  </Link>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <Link to='' className={BeyondAcademicsStyle.itemGrid}>
                  <figure>
                  <img
                      className="img-fluid w-100"
                      src={`https://bbpsbrijvihar.balbharati.org/wp-content/uploads/2026/05/Picture1-1.jpg`}
                      alt='SAGARIKA 2025-26'
                    />
                  </figure>
                    <div className={`${BeyondAcademicsStyle.btnGrid}`}>SAGARIKA 2025-26 <FaDownload /></div>
                  </Link>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <Link to='' className={BeyondAcademicsStyle.itemGrid}>
                  <figure>
                  <img
                      className="img-fluid w-100"
                      src={`https://bbpsbrijvihar.balbharati.org/wp-content/uploads/2026/04/Picture1-2-768x431.jpg`}
                      alt='CALENDAR 2026-27'
                    />
                  </figure>
                    <div className={`${BeyondAcademicsStyle.btnGrid}`}>CALENDAR 2026-27 <FaDownload /></div>
                  </Link>
                </div>
                <div className="col-lg-4 col-sm-6">
                  <Link to='' className={BeyondAcademicsStyle.itemGrid}>
                  <figure>
                  <img
                      className="img-fluid w-100"
                      src={`https://bbpsbrijvihar.balbharati.org/wp-content/uploads/2026/03/EDUBOT.jpg`}
                      alt='AI NEWSLETTER - EDUBOT'
                    />
                  </figure>
                    <div className={`${BeyondAcademicsStyle.btnGrid}`}>AI NEWSLETTER - EDUBOT <FaDownload /></div>
                  </Link>
                </div>
              </div>
            </div> 
          </div>
        </Container>
      </section>
    </div>
  );
};

export default PublicationsRoute;
