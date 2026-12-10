import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import journeyRoad from '../../../assets/images/journeyRoad.png';
import firstBatch from '../../../assets/images/firstBatch.png';
import campus from '../../../assets/images/campus.png';
import foundation from '../../../assets/images/foundation.png';
import recognition from '../../../assets/images/recognition.png';
import CBSEaffiliation from '../../../assets/images/CBSEaffiliation.png';
import schoolAward from '../../../assets/images/schoolAward.png';
import angleArrow from '../../../assets/images/angleArrow.png';
import startingArrow from '../../../assets/images/startingArrow.png';

const TheFoundation = ( ) => {

  return (
    <>
      <section className={`${AboutStyle.theFoundation} ${CommonStyle.spaceTB}`}>
        <Container className="containerBoxed">
          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">The Foundation</h2>
            <p>Bal Bharati Public School, Dwarka was established in 1997 with a vision to provide holistic, value-based education to the growing community of Dwarka. Guided by the Child Education Society, the institution has evolved into one of Delhi’s most respected educational institutions, nurturing generations of learners through academic excellence, innovation, leadership, and character building.</p>
          </div>
        </Container>
      </section>
      <section className={`${AboutStyle.journeyExcellence} ${CommonStyle.spaceTB}`}>
        <Container className="containerBoxed">
          <div className={`text-center ${CommonStyle.titleBlock}`}>
            <h2 className="textBlack">A Journey of Consistent Excellence</h2>
          </div>
        </Container>
        <div className={`${AboutStyle.journeyList}`}>
          <div className={`${AboutStyle.journey}`}>
            <div className={`${AboutStyle.item}`}>
              <h3>1997</h3>
              <figure>
                <img
                src={firstBatch}
                alt="First Batch"
                className="img-fluid"
                />
              </figure>
              <h4>First Batch</h4>
              <p>First batch of students enrolled, marking the beginning of the school’s academic journey.</p>
            </div>
            <div className={`${AboutStyle.item}`}>
              <h3>1999</h3>
              <figure>
                <img
                src={foundation}
                alt="Foundation"
                className="img-fluid"
                />
              </figure>
              <h4>Foundation</h4>
              <p>Foundation stone laid under the guidance of Late Shri K. K. Khullar, former President, Child Education Society.</p>
            </div>
            <div className={`${AboutStyle.item}`}>
              <h3>2001</h3>
              <figure>
                <img
                src={campus}
                alt="Campus"
                className="img-fluid"
                />
              </figure>
              <h4>Campus</h4>
              <p>School shifted to its permanent campus in Sector 12, Dwarka.</p>
            </div>
            <div className={`${AboutStyle.item}`}>
              <h3>2004</h3>
              <figure>
                <img
                src={recognition}
                alt="Recognition"
                className="img-fluid"
                />
              </figure>
              <h4>Recognition</h4>
              <p>Recognition granted by the Directorate of Education, Government of NCT of Delhi.</p>
            </div>
            <div className={`${AboutStyle.item}`}>
              <h3>2007 & 2009</h3>
              <figure>
                <img
                src={CBSEaffiliation}
                alt="CBSE affiliation"
                className="img-fluid"
                />
              </figure>
              <h4>CBSE affiliation</h4>
              <p>CBSE affiliation as a Secondary & Senior Secondary Level.</p>
            </div>
            <div className={`${AboutStyle.item}`}>
              <h3>2017 & 2019</h3>
              <figure>
                <img
                  src={schoolAward}
                  alt="School Award"
                  className="img-fluid"
                />
              </figure>
              <h4>School Award</h4>
              <p>Recipient of the Generation Global Outstanding School Award.</p>
            </div>
          </div>
          <figure className={AboutStyle.journeyRoad}>
            <img
            src={journeyRoad}
            alt="Journey of Consistent Excellence"
            className="img-fluid w-100"
            />
          </figure>
        </div>
      </section>
    </>
  );
};

export default TheFoundation;