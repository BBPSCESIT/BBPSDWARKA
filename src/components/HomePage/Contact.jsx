import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import admissionsIcon from "../../assets/images/admissionsIcon.svg"; 
import calendarIcon from "../../assets/images/calendarIcon.svg"; 
import contactIcon from "../../assets/images/contactIcon.svg"; 
import yellowArrow from "../../assets/images/yellowArrow.svg"; 

const Contact = ()=>{    
    const smoothScroll = () => {
        window.scroll({
          top: 0,
          left: 0,
  
        });
    };
    return(
        <>
            <section className={'contactBlock ' + HomeStyle.contactBlock + ' ' + CommonStyle.spaceTB}>
                <Container className={'containerBoxed'}>
                    <div className={HomeStyle.contentGroup}>
                        <Link to="/" onClick={smoothScroll} className={HomeStyle.content}>
                            <img src={admissionsIcon} alt="" className={'img-fluid'} />
                            <span>Admissions</span>
                            <img src={yellowArrow} alt="" className={'img-fluid'} />
                        </Link>
                        <Link to="/" onClick={smoothScroll} className={HomeStyle.content}>
                            <img src={calendarIcon} alt="" className={'img-fluid'} />
                            <span>Calendar</span>
                            <img src={yellowArrow} alt="" className={'img-fluid'} />
                        </Link>
                        <Link to="/" onClick={smoothScroll} className={HomeStyle.content}>
                            <img src={contactIcon} alt="" className={'img-fluid'} />
                            <span>Contact</span>
                            <img src={yellowArrow} alt="" className={'img-fluid'} />
                        </Link>
                    </div>
                </Container>
            </section>
        </>
    )
}
export default Contact;