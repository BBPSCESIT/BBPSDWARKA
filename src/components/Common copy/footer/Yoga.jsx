import React from 'react';
import FooterStyle from '../../Style/FooterStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import yogaGirl from "../../../assets/images/yogaGirl.png"; 

const Yoga = ()=>{    
    return(
        <>
            <section className={'yogaBlock ' + FooterStyle.yogaBlock}>
                <Container className={'containerBoxed'}>
                    <div className={FooterStyle.content}>
                        <img src={yogaGirl} alt="" className={'img-fluid'} />
                    </div>
                </Container>
            </section>
        </>
    )
}
export default Yoga;