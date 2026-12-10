import React from "react";
import AboutStyle from "../../Style/AboutStyle.module.css";
import CommonStyle from "../../Style/CommonStyle.module.css";
import Container from "react-bootstrap/Container";
import ourCoreValues from "../../../assets/images/ourCoreValues.webp";
import parse from 'html-react-parser';

const OurCoreValues = ({ coretitle, coredata, coreimage }) => {
  
  return (
    <section
      className={
        "coreValuesBlock " +
        AboutStyle.coreValuesBlock +
        " " +
        CommonStyle.spaceTB
      }
    >
      <Container className="containerBoxed">
        <div className={"text-center " + CommonStyle.titleBlock}>
          <h2 className="textBlack">{coretitle?parse(coretitle):''  }</h2>
          
        </div>
        <div className={"ourCoreValues " + AboutStyle.ourCoreValues} style={{ backgroundImage: `url(${coreimage})` }}>
            
          <div className={AboutStyle.rightSide}>

         {coredata ? parse(coredata) : ''}

          </div>
        </div>
{/* 
        <figure className={"text-center " + AboutStyle.imgBlock}>
          <img src={coreimage} alt="Our Core Values" className='img-fluid' />
        </figure> */}
      </Container>
    </section>
  );
};

export default OurCoreValues;
