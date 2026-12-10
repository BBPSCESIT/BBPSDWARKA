import React, { useEffect } from 'react';
import CommonStyle from '../Style/CommonStyle.module.css';  
import { getAllData } from '../../services/routes.services';

const InnerBannerComp = (props)=>{ 
    
    return(
        <section className={'innerBanner ' + CommonStyle.innerBanner} style={{ backgroundImage: `url(${(props.pageBannerImg)})` }}>
            <div className={CommonStyle.bannerContent}>
                <h1>{props.pageTitle}</h1>
            </div> 
        </section>
    )
}

export default InnerBannerComp;