import React, { useState, useEffect } from 'react';
import PhotoGalleryStyle from '../../Style/PhotoGalleryStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import photoGalleryBanner from "../../../assets/images/photoGalleryBanner.webp";
import VideoGalleryList from './VideoGalleryList';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";  
import parse from 'html-react-parser';
import MetaTags from '../../Common/MetaTag.jsx';
const VideoGalleryRoute = () => {
  const [galleryData, setGalleryData] = useState([]);
  const [pageData, setPageData] = useState(null);
    useEffect(() => {
      fetchPhotoGalleryData();
      fetchPhotoMainGalleryData();
    }, []);
  
    const fetchPhotoGalleryData = async () => {     
      try {
            const res = await getAllData("video-gallery");
            if (res?.data?.length) {
            
              setGalleryData(res.data);
              }
          } catch (error) {
            console.error("Photo Gallery banner API Error:", error);
          }
        };
   const fetchPhotoMainGalleryData = async () => {     
      try {
            const res = await getAllData("video-gallery-banner");
            if (res?.data?.length) {
             
              setPageData(res.data[0]);
              }
          } catch (error) {
            console.error("Photo Gallery banner API Error:", error);
          }
        };
  return (
       <> 
      <MetaTags
          title={pageData?.field_meta_title ?? pageData?.title}
          description={pageData?.field_meta_description ?? undefined}
          keywords={pageData?.field_meta_keywords ?? undefined}
          canonicalUrl={pageData?.field_canonical_url ?? undefined}
          ogType={pageData?.field_og_type ?? "website"}
          ogTitle={pageData?.field_og_title ?? pageData?.title}
          ogDescription={pageData?.field_og_description ?? undefined}
          ogUrl={pageData?.field_og_url ?? undefined}
          ogImage={
            pageData?.field_og_image_url
              ? `${constants.Image_BASE_URL}${pageData.field_og_image_url}`
              : undefined
          }
          schema={pageData?.field_og_scheema_code ?? undefined}
        />
    <div className={'photoGalleryPage ' + PhotoGalleryStyle.photoGalleryPage}>
        <InnerPageBanner pageBannerImg={pageData?.field_upload_banner_image_video ? constants.Image_BASE_URL + pageData.field_upload_banner_image_video : photoGalleryBanner  } pageTitle={pageData?.title ? parse(pageData.title) : ""}/>
        <VideoGalleryList data={galleryData} />
    </div>
    </>
    );
};
export default VideoGalleryRoute;