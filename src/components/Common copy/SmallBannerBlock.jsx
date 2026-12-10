import React from 'react';
import Container from 'react-bootstrap/Container';
import CommonStyle from '../Style/CommonStyle.module.css';
import parse from 'html-react-parser';

const SmallBannerBlock = ({smallBannerTitle,smallBannerImg,smallBannerDesc,alt = 'BBPS Solan'}) => {
  return (
    <section className={`lightGraySecBg smallBannerBlock ${CommonStyle.smallBannerBlock}`}>
      <Container className="containerBoxed">
        <div className={`centerBlock text-center ${CommonStyle.centerBlock}`}>
          
          {smallBannerTitle && (
            <div className={CommonStyle.titleBlock}>
              <h2 className="textBlack">{smallBannerTitle}</h2>
            </div>
          )}

          {smallBannerImg && (
            <figure className={`imgBlock ${CommonStyle.imgBlock}`}>
              <img className="img-fluid" src={smallBannerImg}  alt={alt} loading="lazy"/>
            </figure>
          )}

          {smallBannerDesc && (
            <div className={`contentBlock ${CommonStyle.contentBlock}`}>
              {typeof smallBannerDesc === 'string'
                ? parse(smallBannerDesc)
                : smallBannerDesc}
            </div>
          )}

        </div>
      </Container>
    </section>
  );
};

export default SmallBannerBlock;
