import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import parse from "html-react-parser";
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";
import assessmentPolicyBanner from "../../../assets/images/assessmentPolicyBanner.webp";
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import "./BalVatikaAdmissions.css";

const BalVatikaAdmissions = () => {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const res = await getAllData("admissions");
        if (res?.data?.length > 0) {
          setPageData(res.data[0]);
        }
      } catch (error) {
        console.error("Admissions API Error:", error);
      }
    };
    fetchPageData();
  }, []);

  return (
    <>
      <InnerPageBanner
        pageBannerImg={
          pageData?.field_upload_banner_image_admiss
            ? `${constants.Image_BASE_URL}${pageData.field_upload_banner_image_admiss}`
            : assessmentPolicyBanner
        }
        pageTitle={pageData?.title ? parse(pageData.title) : "Admissions"}
      />
      <div className="bv-admissions-page">
      <Helmet>
        <title>Pre-School / Bal Vatika-1 Admission 2027-28 | BBPS Dwarka</title>
      </Helmet>

      <div className="container">
        <header className="hero">
          <span className="badge">Admissions Open · 2027-28</span>
          <h1>Pre-School / Bal Vatika-1 Admission 2027-28</h1>
          <p>
            At Bal Bharati Public School, Dwarka, admissions are conducted through a
            transparent, fair, and well-defined process guided by the Directorate of
            Education (DoE), Government of NCT of Delhi.
          </p>
         
        </header>

        {/* <div className="facts">
          <div className="fact">
            <b>240</b>
            <span>Total seats</span>
          </div>
          <div className="fact">
            <b>1–28 Dec</b>
            <span>Online registration 2026</span>
          </div>
          <div className="fact">
            <b>01.04.2023 – 31.03.2024</b>
            <span>Date of birth range</span>
          </div>
        </div> */}

        <div  className="prospectus ">
          <span>SCHOOL PROSPECTUS</span>
          <a href="https://apibbpsdwarka.balbharati.org/sites/default/files/2026-12/BBPS%20Dwarka%20Preschool%20Admission%20Prospectus%202027%E2%80%9328.pdf">Click here to view the Prospectus</a>
        </div>

        <div className="layout">
          <main>
            <section className="card">
              <h2>Admission Criteria</h2>
              <p className="sub-title">
                For Pre-School / Bal Vatika-1 Registration – 2027-28
              </p>
              <p className="lead">
                Points will be allocated to the applicants based on the following
                criteria:
              </p>
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Criteria</th>
                    <th className="n">Points</th>
                    <th className="n">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>
                      <b>Neighbourhood distance</b>
                    </td>
                    <td></td>
                    <td className="n">50</td>
                  </tr>
                  <tr className="sub">
                    <td>a</td>
                    <td>0 to 5 km</td>
                    <td className="n">50</td>
                    <td></td>
                  </tr>
                  <tr className="sub">
                    <td>b</td>
                    <td>Above 5 up to 7 km</td>
                    <td className="n">30</td>
                    <td></td>
                  </tr>
                  <tr className="sub">
                    <td>c</td>
                    <td>Beyond 7 km</td>
                    <td className="n">20</td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Existing parent (case of sibling)</td>
                    <td className="n">25</td>
                    <td className="n">25</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Firstborn child</td>
                    <td className="n">15</td>
                    <td className="n">15</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>Alumni (of BBPS DW only)</td>
                    <td className="n">10</td>
                    <td className="n">10</td>
                  </tr>
                  <tr className="total">
                    <th colSpan="3">Total points</th>
                    <th className="n">100</th>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className="card">
              <h2>Allotment of Seats</h2>
              <p className="lead">
                <b>Total No of Seats: 240</b>
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Seats (of 240)</th>
                    <th className="n">Share</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>A</td>
                    <td>E.W.S / DG</td>
                    <td className="n">25%</td>
                  </tr>
                  <tr>
                    <td>B</td>
                    <td>Staff wards</td>
                    <td className="n">5%</td>
                  </tr>
                  <tr>
                    <td>C</td>
                    <td>Management discretion</td>
                    <td className="n">20%</td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li>
                  Except for EWS/DG, Staff wards and Management discretion seats,
                  balance seats shall be allotted equitably between boys and girls.
                </li>
                <li>
                  The remaining seats of category B (if any) will become open seats.
                </li>
                <li>There will be no interaction with parent/child.</li>
              </ul>
            </section>

            <section className="card">
              <h2>Admission Schedule</h2>
              <p className="lead">
                Reference Directorate of Education Circular No.
                F.DE.15(172)/PSB/2016/6429-6439 dated 20/11/2026.
              </p>
              <p className="lead">
                <b>
                  <u>Age Criteria:</u>
                </b>{" "}
                Children born between <b>01.04.2023</b> and <b>31.03.2024</b> will
                be eligible for admission to Pre-School.
              </p>
              <ul className="timeline">
                <li>
                  <a href="https://bbpsconnect.org/admission/#/selectsession?school=3">Online registration</a>
                  <b>1 Dec – 28 Dec 2026</b>
                </li>
                <li>
                  <span>Last date of receipt of form</span>
                  <b>28 Dec 2026</b>
                </li>
                <li>
                  <span>Upload of details (open seats)</span>
                  <b>4 Jan 2027</b>
                </li>
                <li>
                  <span>
                    Resolution of queries of parents (by Email:{" "}
                    <a
                      href="mailto:bbpsdw.admission.2027@gmail.com"
                      style={{ color: "#067a78", fontWeight: 600 }}
                    >
                      bbpsdw.admission.2027@gmail.com
                    </a>
                    )
                  </span>
                  <b>5 – 11 Jan 2027</b>
                </li>
                <li>
                  <span>Draw of lots</span>
                  <b>16 Jan 2027</b>
                </li>
                <li>
                  <span>First list and Waiting list 1</span>
                  <b>20 Jan 2027</b>
                </li>
                <li>
                  <span>Queries on first list points</span>
                  <b>21 – 28 Jan 2027</b>
                </li>
                <li>
                  <span>Second list and Waiting list 2 (if any)</span>
                  <b>5 Feb 2027</b>
                </li>
                <li>
                  <span>Parent queries</span>
                  <b>6 – 12 Feb 2027</b>
                </li>
                <li>
                  <span>Subsequent list of admission</span>
                  <b>22 Feb 2027</b>
                </li>
                <li>
                  <span>Closure of admission process</span>
                  <b>12 Mar 2027</b>
                </li>
              </ul>
            </section>

            <section className="card">
              <h2>Important Instructions</h2>
              <p className="sub-title">
                For filling the online application form for Pre-School / Bal
                Vatika-1 Admission 2027-28
              </p>
              <ol className="inst">
                <li>All the fields marked with a star (*) are mandatory.</li>
                <li>
                  Please retain the transaction ID and copy of the form received.
                </li>
                <li>
                  Distance shall be measured from the school’s main gate no. 1 to
                  your residence address using google maps aerial/radial distance.
                </li>
                <li>
                  Parents are required to select the appropriate distance range and
                  enter the accurate aerial distance from the school. Any discrepancy
                  found in the information provided may result in the cancellation
                  of the application form.
                </li>
                <li>
                  “Rent Agreement” will not be considered as valid proof of
                  residence.
                </li>
                <li>
                  Guidelines for Uploading the Applicant’s Photograph:
                  <ol type="i">
                    <li>The photograph must be in a dark background colour.</li>
                    <li>
                      Please ensure that the RECENT passport-sized photograph of
                      your ward is uploaded (not more than 1 month old).
                    </li>
                    <li>
                      Image format should be in .jpg only and size should be less
                      than 500 KB.
                    </li>
                  </ol>
                </li>
                <li>
                  Recheck all the details carefully before clicking on submit as no
                  corrections will be allowed after submission.
                </li>
                <li>
                  In case of any error in the form follow the steps as given below:
                  <ol type="i">
                    <li>Fill a new form by making a fresh payment.</li>
                    <li>New registration number will be generated.</li>
                    <li>
                      To delete the old registration number parents must inform the
                      school through email – (
                      <a
                        href="mailto:bbpsdw.admission.2027@gmail.com"
                        style={{ color: "#067a78", fontWeight: 600 }}
                      >
                        bbpsdw.admission.2027@gmail.com
                      </a>
                      ). Otherwise, it will be treated as a duplicate entry and will
                      lead to cancellation.
                    </li>
                  </ol>
                </li>
                <li>
                  For Sibling (Existing Parents) – The applicant’s elder child
                  (biological brother or sister, not a cousin) must be currently
                  studying at BBPS Dwarka.
                </li>
                <li>
                  For ALUMNI Category – The parent of the applicant must have passed
                  X/XII board from Bal Bharati Public School, Dwarka. Alumni parent
                  will be required to share their Active Alumni registration number
                  (Active ID).
                </li>
                <li>
                  In case of a single parent provide the details of Father or Mother
                  (as applicable).
                </li>
                <li>
                  The age relaxation for admission of up to one month may be granted
                  at the level of head of school in the minimum &amp; upper age
                  limit for these classes. The parents may approach the Head of
                  School/Principal for seeking age relaxation through a manual
                  application.
                </li>
              </ol>
              <div className="note">
                <b>Important Note:</b> DO NOT refresh the page while making an
                ONLINE payment. Please do not press the back arrow on the address
                bar.
              </div>
              <div className="apply">
                <p className="lead" style={{ marginBottom: "8px" }}>
                  Online Link for PS / BV-1 Admission (2027-28)
                </p>
                <a className="btn" href="https://bbpsconnect.org/admission/#/selectsession?school=3">
                  Click here to apply
                </a>
              </div>
            </section>

            <div className="quote">
              “Bal Bharati: Where Every Step Is a Leap Towards Excellence.”
            </div>
            <div className="notice">
              <b>Notice:</b> Admissions are subject to eligibility criteria,
              availability of seats, and applicable guidelines issued by the
              Directorate of Education and other competent authorities from time to
              time.
            </div>
          </main>
        </div>
      </div>
    </div>
    </>
  );
};

export default BalVatikaAdmissions;
