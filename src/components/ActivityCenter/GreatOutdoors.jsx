import React from 'react';
import BoardingStyle from '../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import greatOutdoors from "../../assets/images/greatOutdoors-D0X5On0H_0.jpg"; 
import parse from "html-react-parser";
const GreatOutdoors = ({title, description, outdoorImage}) => {
  return (
    <section className={'whiteBg healthSafetyBlock ' + BoardingStyle.healthSafetyBlock + ' ' + CommonStyle.spaceT}>
      <Container className={'containerBoxed'}>
        <div className={BoardingStyle.healthSafetyList + ' ' + CommonStyle.spaceB}>
              <div className={BoardingStyle.itemBlock}>
               <h3>{title ? parse(title) : ""}</h3>
                <div className={'row ' + BoardingStyle.row}>
                  <div className="col-lg-4">
                    <figure className={BoardingStyle.imgBlock}><img className="img-fluid w-100" src={outdoorImage} alt='' /></figure>
                  </div>
                  <div className="col-lg-8">
                    <div  className={BoardingStyle.contentBlock}>
                       <div className={BoardingStyle.content}>    
                     {description ? parse(description) : ""}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
        </div>
      </Container>
    </section>
    );
};
export default GreatOutdoors;