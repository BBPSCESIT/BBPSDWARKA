import React, { useState, useEffect } from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container'; 
import st7 from "../../../assets/images/st7.png";
import st8 from "../../../assets/images/st8.png";
import st9 from "../../../assets/images/st9.png";
import st10 from "../../../assets/images/st10.png";
import shivajiHouse from "../../../assets/images/shivajiHouse.png";
import tagoreHouse from "../../../assets/images/tagoreHouse.png";
import ashokaHouse from "../../../assets/images/ashokaHouse.png";
import ramanHouse from "../../../assets/images/ramanHouse.png";
import constants from '../../../services/constants';
import parse from 'html-react-parser';

const HouseSystem = ({oneview, secondview, thirdview, forthView}) => {
  if (!oneview) {return null; }
  if (!secondview) {return null;}
  if (!thirdview) {return null;}  
  if (!forthView) {return null;}  
  return (
    <section className={'lightGreenBg houseSystemBlock ' + BoardingStyle.houseSystemBlock + ' ' + CommonStyle.spaceTB}>
      <Container className={'containerBoxed'}> 
        <div className={BoardingStyle.houseHead}>
          <div className="row justify-content-center">
            {oneview.map((item, index) => (
            <div className="col-xl-4 col-lg-6" key={index}>
              <div className={'text-center ' + BoardingStyle.itemBlock}>
                <figure className={BoardingStyle.imgBlock}><img className="img-fluid" src={constants.Image_BASE_URL + item.field_upload_image_house} alt="" /></figure>
                <div className={BoardingStyle.content}>
                  <h3>{parse(item.field_post)}</h3>
                  <h4>{parse(item.field_name_house)}</h4> 
                  <p>{parse(item.field_class_house)}</p>
                </div>
              </div>
            </div>
              ))}
           
           
          </div>
        </div>
        <div className={BoardingStyle.houseNumber}>
          <div className={BoardingStyle.housePerfect}>
            <div className={'f40 ' + BoardingStyle.houseTtile}><span>House Prefects</span></div>
            <div className={'row justify-content-center ' + BoardingStyle.row}>
              {secondview.map((item, index) => (
                 <div className={'col-xl-3 col-lg-6 ' + BoardingStyle.col} key={index}>
                <div className={'text-center ' + BoardingStyle.itemBlock}>
                  <figure className={BoardingStyle.imgBlock}><img className="img-fluid" src={constants.Image_BASE_URL + item.field_upload_image_perfect} alt={parse(item.field_name_perfect)} /></figure>
                  <div className={BoardingStyle.content}>
                    <h3>{parse(item.field_house_name)}</h3>
                    <h4>{parse(item.field_name_perfect)}</h4> 
                    <p>{parse(item.field_profile_perfect)}</p>
                  </div>
                  <div className={BoardingStyle.content + ' ' + BoardingStyle.contentHover}>
                    <img className="img-fluid" src={constants.Image_BASE_URL + item.field_upload_icon_perfect} alt={parse(item.field_sub_title_perfect)} />
                    <h3>{parse(item.field_house_name)}</h3>
                    <h4>{parse(item.field_sub_title_perfect)}</h4>
                    {parse(item.field_description_perfect) }
                    {parse}
                  </div>
                </div>
              </div>
              ))}
             
             
            </div>
          </div>

          <div className={BoardingStyle.housePerfect}>
            <div className={'f40 ' + BoardingStyle.houseTtile}><span>House Prefects</span></div>
            <div className={'row justify-content-center ' + BoardingStyle.row}>
              {forthView.map((item, index) => (
              <div className={'col-xl-3 col-lg-6 ' + BoardingStyle.col}>
                <div className={'text-center ' + BoardingStyle.itemBlock}>
                  <figure className={BoardingStyle.imgBlock}><img className="img-fluid" src={constants.Image_BASE_URL + item.field_upload_image_pe} alt="" /></figure>
                  <div className={BoardingStyle.content}>
                    <h3>{parse(item.field_house_name_pe)}</h3>
                    <h4>{parse(item.field_name_pe)}</h4> 
                    <p>{parse(item.field_profile_pe)}</p>
                  </div>
                  <div className={BoardingStyle.content + ' ' + BoardingStyle.contentHover}>
                    <img className="img-fluid" src={constants.Image_BASE_URL + item.field_upload_icon_pe} alt="" />
                    <h3>{parse(item.field_house_name_pe)}</h3>
                    <h4>{parse(item.field_sub_title_pe)}</h4>
                    {parse(item.field_description_pe) }
                  </div>
                </div>
              </div>
              ))}
            </div>
          </div>

          <div className={BoardingStyle.housePerfect}>
            <div className={'f40 ' + BoardingStyle.houseTtile}><span>Members</span></div>
            <div className={'row justify-content-center ' + BoardingStyle.row}>
              {thirdview.map((item, index) => (
                <div className={'col-xl-3 col-lg-6 ' + BoardingStyle.col} key={index}>
                <div className={'text-center ' + BoardingStyle.itemBlock}>
                  <figure className={BoardingStyle.imgBlock}><img className="img-fluid" src={constants.Image_BASE_URL + item.field_upload_image_image} alt={parse(item.field_name_member)} /></figure>
                  <div className={BoardingStyle.content}>
                    <h3>{parse(item.field_profile_member)}</h3>
                    <h4>{parse(item.field_name_member)}</h4> 
                  </div>
                </div>
              </div>
                ))}
            
            
            </div>
          </div>
        </div>  
      </Container>
    </section>
  );
};
export default HouseSystem;