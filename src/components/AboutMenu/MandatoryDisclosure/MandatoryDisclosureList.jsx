import React from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 

const MandatoryDisclosureList = ({title,description}) => { 

  return (
    <section className={'whiteBg mandatoryDisclosureList ' + AboutStyle.mandatoryDisclosureList + ' ' + CommonStyle.spaceTB}> 
      <Container className={'containerBoxed'}>
        <div className={'text-center ' + CommonStyle.titleBlock}>
          <h2 className='textBlack'>{title}</h2>
          {/* <p>All CBSE-mandated disclosures, including annual reports, financial transparency documents, and safety policies, are accessible here for parents and stakeholders.</p> */}
        </div> 
         {/* <div className="mandatory-group">
          <div className="table-responsive tabeTheme">
            <h3>A: General Information</h3>
            <table className="table table-bordered">
              <thead>
                  <tr>
                      <th className="nowrap">SL No.</th>
                      <th>Information</th>
                      <th>Details</th>
                  </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Name of the School</td>
                  <td>BAL BHARATI PUBLIC SCHOOL, SOLAN</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Affiliation No. (if applicable) </td>
                  <td>630268</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>School Code (if applicable)</td>
                  <td>43258</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Complete address with pin code</td>
                  <td>Glady Dhank, P.O. Oachghat, Teh. &amp; Distt. Solan (H.P.) PIN 173223</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Principal name / headmaster &amp; qualification</td>
                  <td>Mr. Vinod Kumar (M.A, M.Phil.)</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>School Email ID</td>
                  <td>bbpssolan@balbharati.org</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>Contact Details</td>
                  <td>8894224809</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="table-responsive tabeTheme">
            <h3>B: Documents and Information</h3>
            <table className="table table-bordered">
              <thead>
                <tr>
                    <th className="nowrap">SL No.</th>
                    <th>Documents / Information</th>
                    <th>Link</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Copies of affiliation/upgradation letter and recent extension of affiliation, if any</td>
                  <td>
                    <a href="https://drive.google.com/file/d/1WkpooHDpzoyerVUopIVcukhjFW9_oaDC/view" target="_blank">View Document</a>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Copies of societies/trust/company registration/renewal certificate, as applicable</td>
                  <td><a href="https://drive.google.com/file/d/1-OiYk-A1N6NINoqD1kACXGw1N1U5upFQ/view" target="_blank">View Document</a></td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Copy of no objection certificate (noc) issued, if applicable, by the state govt./ut</td>
                  <td><a href="https://drive.google.com/file/d/1mgQCns4VO21OnhCitZbkpS2vnRZvKIj3/view" target="_blank">View Document</a></td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Copies of recognition certificate under rte act, 2009, and it's renewal if applicable</td>
                  <td><a href="https://drive.google.com/file/d/16Xk_HjzLGVXAJJSTH50J7LYuQakHPtvG/view" target="_blank">View Document</a></td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Copy of valid building safety certificate as per the national building code</td>
                  <td><a href="https://drive.google.com/file/d/1kDENYQpAfY0r41ydLXClE5e_aM2-bVwM/view" target="_blank">View Document</a></td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>Copy of valid fire safety certificate issued by the competent authority</td>
                  <td><a href="https://drive.google.com/file/d/1IygeSQpXAXZI_7GmpZRgaYe-1PRcJM1o/view" target="_blank">View Document</a></td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>Copy of the deo certificate submitted by the school for affiliation/upgradation/extension of affiliationor self certification by school</td>
                  <td><a href="https://drive.google.com/file/d/1EwPCdCq2Rzn1Z-XV0RE65yozzdWYOXsl/view" target="_blank">View Document</a></td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>Copies of valid drinking water, health and sanitation certificates and water testing report</td>
                  <td><a href="https://drive.google.com/file/d/1Wul6TqW_YPToLI5EiXjgcoXYRMYyWQ2F/view" target="_blank">View Document</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="table-responsive tabeTheme">
            <h3>C: Result and Academics</h3>
            <table className="table table-bordered">
              <thead>
                <tr>
                    <th className="nowrap">SL No.</th>
                    <th>Documents / Information</th>
                    <th>Link</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Fee structure of the school</td>
                  <td><a href="https://drive.google.com/file/d/1elHXNW-2ZIIHPvdBQA-woVmSaz_veWog/view" target="_blank">Click Here</a></td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Annual Academic Calendar</td>
                  <td><a href="https://drive.google.com/file/d/1sw9fZzHBoZ5v5uV-5u5Fxo0XIRlNKeqA/view" target="_blank">Click Here</a></td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>List of school management committee (smc)</td>
                  <td><a href="https://drive.google.com/file/d/1nCSXhKvP4_mdsdIUVKT5lcIav_G1cnDL/view" target="_blank">Click Here</a></td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>List of parents teachers' association (pta) members</td>
                  <td><a href="https://drive.google.com/file/d/1Lrv6W-HOc0cWasS6BpynZQvhefW4nYMy/view" target="_blank">Click Here</a>
                  </td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Last three-year result of the board examination (as per applicablility)</td>
                  <td><a href="https://docs.google.com/spreadsheets/d/1Lu6aAkAWwCv9YmiIREHH-K2Nru2JWljq/edit?usp=sharing&amp;ouid=115683173416798731815&amp;rtpof=true&amp;sd=true" target="_blank">Click Here</a></td>
                </tr>
              </tbody>
            </table>
          </div>
           <div className="table-responsive tabeTheme">
            <h4>Result Class: X</h4>
            <table className="table table-bordered">
              <thead>
                <tr>
                    <th className="year">Year</th>
                    <th>Registered Students</th>
                    <th>Students Passed</th>
                    <th>Pass Percentage</th>
                    <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="year">2024-25</td>
                  <td>16</td>
                  <td>16</td>
                  <td>100%</td>
                  <td><a href="https://docs.google.com/spreadsheets/d/1Lu6aAkAWwCv9YmiIREHH-K2Nru2JWljq/edit?usp=sharing&amp;ouid=115683173416798731815&amp;rtpof=true&amp;sd=true" target="_blank">View</a></td>
                </tr>
                <tr>
                  <td className="year">2023-24</td>
                  <td>14</td>
                  <td>14</td>
                  <td>100%</td>
                  <td><a href="https://docs.google.com/spreadsheets/d/1Lu6aAkAWwCv9YmiIREHH-K2Nru2JWljq/edit?usp=sharing&amp;ouid=115683173416798731815&amp;rtpof=true&amp;sd=true" target="_blank">View</a></td>
                </tr>
                <tr>
                  <td className="year">2022-23</td>
                  <td>12</td>
                  <td>12</td>
                  <td>100%</td>
                  <td><a href="https://docs.google.com/spreadsheets/d/1Lu6aAkAWwCv9YmiIREHH-K2Nru2JWljq/edit?usp=sharing&amp;ouid=115683173416798731815&amp;rtpof=true&amp;sd=true" target="_blank">View</a></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="table-responsive tabeTheme">
            <h3>D: Staff (Teaching)</h3>
            <table className="table table-bordered">
              <thead>
                <tr>
                    <th className="nowrap">SL No.</th>
                    <th>Information</th>
                    <th>Number/Strength</th>
                    <th>Name and qualifications</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1.</td>
                  <td>Principal / Headmaster</td>
                  <td>01</td>
                  <td>Mr. Vinod Kumar (M.A, M.Phil.)</td>
                </tr>
                <tr>
                  <td>2.</td>
                  <td>Total No. of Teachers</td>
                  <td>14</td>
                  <td><a href="https://drive.google.com/file/d/1Um2V3faI8GH0l8GmqAdOL22bvnBdqHDy/view" target="_blank">Click Here</a></td>
                </tr>
                <tr>
                  <td></td>
                  <td>TGT</td>
                  <td>07</td>
                  <td><a href="https://drive.google.com/file/d/1Um2V3faI8GH0l8GmqAdOL22bvnBdqHDy/view" target="_blank">Click Here</a></td>
                </tr>
                <tr>
                  <td></td>
                  <td>PRT</td>
                  <td>07</td>
                  <td><a href="https://drive.google.com/file/d/1Um2V3faI8GH0l8GmqAdOL22bvnBdqHDy/view" target="_blank">Click Here</a></td>
                </tr>
                <tr>
                  <td>3.</td>
                  <td>Teachers Section Ratio</td>
                  <td>1.5</td>
                  <td></td>
                </tr>
                <tr>
                  <td>4.</td>
                  <td>Details of Special Educator</td>
                  <td>NIL</td>
                  <td></td>
                </tr>
                <tr>
                  <td>5.</td>
                  <td>Details of Counsellor &amp; Wellness Teacher</td>
                  <td>NIL</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="table-responsive tabeTheme">
            <h3>E: School Infrastructure</h3>
            <table className="table table-bordered">
              <thead>
                <tr>
                    <th className="nowrap">SL No.</th>
                    <th>Information</th>
                    <th>Details</th>
                </tr>
              </thead>
              <tbody>
              <tr>
                <td>1.</td>
                <td>Total campus area of the school (in sqr mtr)</td>
                <td>90689.67</td>
              </tr>

              <tr>
                <td>2.</td>
                <td>No. and size of the classroom (in sqr mtr)</td>
                <td>25 &amp; 46.45</td>
              </tr>

              <tr>
                <td>3.</td>
                <td>No. and size of laboratories including computer labs (in sqr mtr)</td>
                <td>02 &amp; 55.74</td>
              </tr>

              <tr>
                <td>4.</td>
                <td>No. and size of library (in sqr mtr)</td>
                <td>01 &amp; 177</td>
              </tr>

              <tr>
                <td>5.</td>
                <td>Internet facility (yes/no)</td>
                <td>yes</td>
              </tr>

              <tr>
                <td>6.</td>
                <td>No. of girls toilets</td>
                <td>03</td>
              </tr>

              <tr>
                <td>7.</td>
                <td>No. of boys toilets</td>
                <td>03</td>
              </tr>

              <tr>
                <td>8.</td>
                <td>No. of cwsn toilets</td>
                <td>03</td>
              </tr>

              <tr>
                <td>9.</td>
                <td>Link of you tube video of the inspection of school covering the infrastructure of the school</td>
                <td>
                  <a href="https://www.youtube.com/watch?si=82STvCU7AVmMWJy-&amp;v=yStcXRQ319Q&amp;feature=youtu.be" target="_blank">Click here</a>
                </td>
              </tr>
            </tbody>
            </table>
          </div>
        </div>  */}
        {description}
      </Container>
    </section>
  );
};
export default MandatoryDisclosureList;