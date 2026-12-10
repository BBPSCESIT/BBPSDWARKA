import React, { useState, useEffect } from 'react';
import PhotoGalleryStyle from '../../Style/PhotoGalleryStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import LightGallery from 'lightgallery/react';
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import lgZoom from 'lightgallery/plugins/zoom';
import constants from '../../../services/constants';
import parse from 'html-react-parser';


const PhotoGalleryDetailList = ({gallery}) => {
  const onInit = () => {
      console.log('lightGallery has been initialized');
  };
//   console.log("gallery",gallery);
  return (
     <section className={'lightGrayBg photoGalleryList ' + PhotoGalleryStyle.photoGalleryList + ' ' + CommonStyle.spaceTB}>
        <Container className={'containerBoxed'}>
            <div className={'whiteBg applyOnlineBlock ' + PhotoGalleryStyle.galleryListBlock}>
                <div className="row topFilter">
                    <div className="col-12">
                        <h2 className="f40">{gallery?.title ? parse(gallery?.title):""   }</h2>
                    </div>
                </div>
                <div className='galleryDetailItem'>
                    <LightGallery onInit={onInit} speed={500} plugins={[lgZoom]} mode="lg-fade">
                        {gallery?.view?.map((item, index) => (
                             <a data-src={constants.Image_BASE_URL+""+item?.field_upload_image_photo_gallery } key={index} className='galleryItem' data-aos="zoom-in" data-aos-delay="300">
                            <img className="img-fluid w-100" src={constants.Image_BASE_URL+""+item?.field_upload_image_photo_gallery } alt="" />
                        </a> 
                            ))}
                       
                        
                    </LightGallery>
                </div>
            </div>
        </Container>    
    </section>
    );
};
export default PhotoGalleryDetailList;