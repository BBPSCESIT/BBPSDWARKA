import React, { useState, useEffect } from 'react';
import AboutStyle from '../../Style/AboutStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import presidentsPic from "../../../assets/images/presidentsPic.webp";

const MessageFromPresidentv2 = () => {
  
  return (
    <section className={'messageBlock ' + AboutStyle.messageBlock + ' ' + CommonStyle.spaceTB}> 
      <Container className={'containerBoxed'}>
        <div className={'text-center ' + CommonStyle.titleBlock + ' ' + AboutStyle.titleBlock}>
          <h2 className='textBlack'>Message From The President</h2>
          <h3>Moving Ahead with Purpose</h3>
        </div> 
        <div className={AboutStyle.presidentsBlock2}>
          <div className='row align-items-center'>
              <div className="col-lg-5">
                <figure className={AboutStyle.imgBlock}>
                  <img src={presidentsPic} alt="Presidents" className='img-fluid' />
                </figure>
              </div>
              <div className="col-lg-7">
                 <div className={AboutStyle.content2}>
                    <p>The Child Education Society® (CES) is a beacon of transformative education, founded in 1944, and led by visionaries like Lala Hansraj Gupta, Mr KK Khullar and Mr LR Channa. Today, CES nurtures young minds across 26 premier institutions, blending academic excellence with timeless values of wisdom, empathy, and perseverance.</p>
                    <p>Education at our schools transcends textbooks. Through a ‘learning by doing’ approach, students engage in hands-on activities and interdisciplinary projects that cultivate critical thinking, creative problem-solving, and resilience. Beyond academics, our schools champion sustainability and social responsibility, involving students in green initiatives and community outreach programmes. These experiences instil a sense of environmental stewardship and compassion, shaping responsible global citizens.</p>
                  </div>
              </div>
              <div className="col-lg-12">
                <div className={AboutStyle.content2}>
                  <p>Central to this vision is our team of passionate educators, who continuously refine their craft to create stimulating learning environments. Supported by world-class infrastructure and a strong focus on safety, inclusivity, and engagement, our students thrive in an atmosphere that balances tradition and innovation.</p>
                  <p>As we forge ahead, CES remains committed to embracing evolving educational paradigms, fostering compassionate, confident, and future-ready individuals. Together, we continue to inspire young minds to dream, achieve, and lead with purpose.</p>
                  <p><strong>Nikhil Channa</strong><br></br>President, Child Education Society®</p>
                </div>
              </div>
          </div>
        </div>
      </Container>
    </section>
    );
};
export default MessageFromPresidentv2;