import React from 'react';
import HomeStyle from '../Style/HomeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import yogaGirl from "../../assets/images/yogaGirl.png"; 

const Yoga = ()=>{    
    return(
        <>
            <section className={'yogaBlock ' + HomeStyle.yogaBlock}>
                <Container className={'containerBoxed'}>
                    <div className={HomeStyle.content}>
                        <img src={yogaGirl} alt="" className={'img-fluid'} />
                    </div>
                </Container>
            </section>
        </>
    )
}
export default Yoga;