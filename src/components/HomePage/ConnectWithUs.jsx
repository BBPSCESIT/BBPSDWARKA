import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import connectWithUs from "../../assets/images/connectWithUs.svg"; 
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";

const ConnectWithUs = ()=>{    
    return(
        <>
            <section className={'connectWithUsBlock ' + HomeStyle.connectWithUsBlock + ' ' + CommonStyle.spaceTB}>
                <Container className={'containerBoxed'}>
                    <div className={HomeStyle.content}>
                        <img src={connectWithUs} alt="" className={'img-fluid'} />
                        <ul className={'d-flex align-items-center justify-content-center ' + HomeStyle.socialIcons}>
                        <li>
                            <Link href="https://www.facebook.com/BalBharatiPublicSchool" target="_blank" rel="noopener noreferrer"><FaFacebookF  /></Link>
                        </li>
                        <li>
                            <Link to="https://www.linkedin.com/company/balbharatipublicschool/" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></Link>
                        </li>
                        <li>
                            <Link to="https://www.instagram.com/balbharatipublicschoolindia" target="_blank" rel="noopener noreferrer"><FaInstagram /></Link>
                        </li>
                        <li>
                            <Link to="https://www.youtube.com/@Balbharatipublicschool-l7x" target="_blank" rel="noopener noreferrer"><FiYoutube /></Link>
                        </li>
                        </ul>
                    </div>
                </Container>
            </section>
        </>
    )
}
export default ConnectWithUs;