import React, { useState, useEffect } from 'react';
import PhotoGalleryStyle from '../../Style/PhotoGalleryStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import photoGalleryBanner from "../../../assets/images/photoGalleryBanner.webp";
import VideoGalleryDetailList from './VideoGalleryDetailList';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";  
import parse from 'html-react-parser';
import MetaTags from '../../Common/MetaTag.jsx';  

const VideoGalleryDetailRoute = () => {
    const currentUrl = window.location.pathname;
    const slug = currentUrl.split("/").pop();
    const [galleryData, setGalleryData] = useState([]);
  const [pageData, setPageData] = useState(null);
  
      useEffect(() => {
        fetchPhotoGalleryData();
      }, []);
    
      const fetchPhotoGalleryData = async () => {     
        try {
              const res = await getAllData(`video-gallery-details/${slug}`);
              if (res?.data?.length) {
  
                const selectedGallery = res.data.find(
                  (item) => item.field_url_gallery === slug
                );
  
                setGalleryData(res?.data[0]);
                setPageData(res?.data[0]);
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
          ogUrl={pageData?.field_og_url ?? undefined}    />

    <div className={'photoGalleryPage ' + PhotoGalleryStyle.photoGalleryPage}>
        <InnerPageBanner pageBannerImg={pageData?.field_upload_inner_page_banner ? constants.Image_BASE_URL+""+pageData?.field_upload_inner_page_banner : photoGalleryBanner} pageTitle="Video Gallery" />
        <VideoGalleryDetailList gallery={galleryData} />
    </div>
       </>
    );
};
export default VideoGalleryDetailRoute;