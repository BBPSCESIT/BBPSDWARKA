import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import parse from "html-react-parser";

const GeneralFacilities = ({ title, description }) => { 

  if (!title && !description) return null;
  return (
    <section className={'whiteBg generalFacilitiesBlock ' + AboutStyle.generalFacilitiesBlock + ' ' + CommonStyle.spaceTB}> 
      <Container className={'containerBoxed'}>
        <div className={'text-center ' + CommonStyle.titleBlock + ' ' + AboutStyle.titleBlock}>
            {title && <h2 className='textBlack'>{parse(title)}</h2>}
          
            <p>{typeof description === "string" && parse(description)}</p>
        </div> 
      </Container>
    </section>
    );
};
export default GeneralFacilities;