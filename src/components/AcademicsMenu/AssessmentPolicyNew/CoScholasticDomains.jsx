import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AcademicsStyle from '../../Style/AcademicsStyle.module.css';
import Container from 'react-bootstrap/Container';
import coScholastic1 from '../../../assets/images/coScholastic1.png';
import coScholastic2 from '../../../assets/images/coScholastic2.png';
import coScholastic3 from '../../../assets/images/coScholastic3.png';
import scholastic1 from '../../../assets/images/scholastic1.jpg';
import scholastic2 from '../../../assets/images/scholastic2.jpg';
import scholastic3 from '../../../assets/images/scholastic3.jpg';
import scholastic4 from '../../../assets/images/scholastic4.jpg';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const CoScholasticDomains = () => {
  //Carousel
    const responsive = {
          desktop: { breakpoint: { max: 3000, min: 1200 }, items: 2 },
  
          tablet:  { breakpoint: { max: 1199, min: 992 }, items: 2 },
  
          smallTablet: { breakpoint: { max: 991, min: 576 }, items: 2 },
  
          mobile:  { breakpoint: { max: 575, min: 0 }, items: 1 }
      };

  return (

    <section className={`coScholasticDomains ${AcademicsStyle.coScholasticDomains} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={'row'}>
            <div className={`col-lg-6  ${AcademicsStyle.leftBlock}`}>
              <div className={`text-left ${CommonStyle.titleBlock} ${AcademicsStyle.titleBlock}`}>
                <h2 className="textBlack">Co-Scholastic Domains</h2>
                <p>At BBPS Dwarka, holistic development is celebrated alongside academic achievement. Our co-scholastic assessment framework nurtures diverse talents, life skills and personal growth, creating confident and well-rounded learners. </p>
                <ul>
                  <li><img src={coScholastic1} alt="Sustained Academic Excellence" className='img-fluid' />Sustained Academic Excellence</li>
                  <li><img src={coScholastic2} alt="Life Skills Development" className='img-fluid' />Life Skills Development</li>
                  <li><img src={coScholastic3} alt="Holistic Appraisal" className='img-fluid' />Holistic Appraisal</li>
                </ul>
              </div>
            </div>
             <div className={`col-lg-6 ${AcademicsStyle.rightBlock}`}>
             <div className={`scholasticOwlContainer ${AcademicsStyle.scholasticOwlContainer}`}>
                <Carousel
                        responsive={responsive}
                        infinite={true}
                        autoPlay={false}
                        arrows={true}
                    >
                    <div className={AcademicsStyle.scholasticElementMain} >
                      <figure>
                          <img src={scholastic1} alt='Creative Arts' className={'w-100 img-fluid'} />
                          <figcaption>Creative Arts</figcaption>
                      </figure>   
                    </div> 
                    <div className={AcademicsStyle.scholasticElementMain} >
                      <figure>
                          <img src={scholastic2} alt='Physical Education' className={'w-100 img-fluid'} />
                          <figcaption>Physical Education</figcaption>
                      </figure>   
                    </div> 
                    <div className={AcademicsStyle.scholasticElementMain} >
                      <figure>
                          <img src={scholastic3} alt='Co-Curricular Activities' className={'w-100 img-fluid'} />
                          <figcaption>Co-Curricular Activities</figcaption>
                      </figure>   
                    </div> 
                    <div className={AcademicsStyle.scholasticElementMain} >
                      <figure>
                          <img src={scholastic4} alt='Co-Curricular Activities' className={'w-100 img-fluid'} />
                          <figcaption>Co-Curricular Activities</figcaption>
                      </figure>   
                    </div> 
                </Carousel> 
            </div>  
            </div>
        </div>  
      </Container>
    </section>
  );
};

export default CoScholasticDomains;