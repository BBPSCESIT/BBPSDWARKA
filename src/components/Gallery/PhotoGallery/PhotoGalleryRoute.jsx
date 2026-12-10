import React, { useState, useEffect } from 'react';
import PhotoGalleryStyle from '../../Style/PhotoGalleryStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import InnerPageBanner from "../../Common/InnerPageBanner";  
import MetaTags from '../../Common/MetaTag.jsx';
import PhotoGalleryList from './PhotoGalleryList';
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";  
import parse from 'html-react-parser';

const PhotoGalleryRoute = () => {
const [galleryData, setGalleryData] = useState([]);
const [pageData, setPageData] = useState(null);
  useEffect(() => {
    fetchPhotoGalleryData();
    
  }, []);

  const fetchPhotoGalleryData = async () => {     
    try {
          const res = await getAllData("photo-gallery-banner");
          if (res?.data?.length) {
            setGalleryData(res.data[0]);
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
        <InnerPageBanner
         pageBannerImg={constants.Image_BASE_URL+""+pageData?.field_upload_banner_image_photo }
        pageTitle={pageData?.title } />
        <PhotoGalleryList />
    </div>
    </>
    );
};
export default PhotoGalleryRoute;