import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import BoardingLifeStyle from '../../Style/BoardingLifeStyle.module.css';
import Container from 'react-bootstrap/Container';
import constants from '../../../services/constants.js';
import parse from 'html-react-parser';

const SportsInfrastructure = ({ sporttitle, sportdesc, sportdetail = [] }) => {
  const getImageUrl = (path) => {
    if (!path) return '';
    return `${constants.Image_BASE_URL}${path}`;
  };

  return (
    <section
      className={`${BoardingLifeStyle.sportsInfrastructure} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div
          className={`text-center ${CommonStyle.titleBlock} ${BoardingLifeStyle.titleBlock}`}
        >
          <h2 className="textBlack">{sporttitle}</h2>

          {sportdesc && (
            <div>
              {typeof sportdesc === 'string'
                ? parse(sportdesc)
                : sportdesc}
            </div>
          )}
        </div>

        <div className="row">
          {/* Swimming Facility */}
          {sportdetail[0] && (
            <div className="col-lg-8">
              <figure className={BoardingLifeStyle.imgBlock}>
                <img
                  src={getImageUrl(
                    sportdetail[0].field_upload_image_sports
                  )}
                  alt={sportdetail[0].field_title_sports}
                  className="img-fluid"
                />
                <figcaption>
                  {sportdetail[0].field_title_sports}
                </figcaption>
              </figure>
            </div>
          )}

          {/* Basketball Arena */}
          {sportdetail[1] && (
            <div className="col-lg-4">
              <figure className={BoardingLifeStyle.imgBlock}>
                <img
                  src={getImageUrl(
                    sportdetail[1].field_upload_image_sports
                  )}
                  alt={sportdetail[1].field_title_sports}
                  className="img-fluid"
                />
                <figcaption>
                  {sportdetail[1].field_title_sports}
                </figcaption>
              </figure>
            </div>
          )}

          {/* Badminton and Indoor */}
          {sportdetail[2] && (
            <div className="col-lg-5">
              <div
                className={`${BoardingLifeStyle.imgBlock} ${BoardingLifeStyle.badmintonBlock}`}
              >
                <img
                  src={getImageUrl(
                    sportdetail[2].field_upload_image_sports
                  )}
                  alt={sportdetail[2].field_title_sports}
                  className="img-fluid"
                />

                <div className={BoardingLifeStyle.contentBlock}>
                  <h3>{sportdetail[2].field_title_sports}</h3>

                  {sportdetail[2].field_description_sports &&
                    parse(sportdetail[2].field_description_sports)}
                </div>
              </div>    
            </div>
          )}

          {/* Athlete Outdoor Ground */}
          {sportdetail[3] && (
            <div className="col-lg-7">
              <figure className={BoardingLifeStyle.imgBlock}>
                <img
                  src={getImageUrl(
                    sportdetail[3].field_upload_image_sports
                  )}
                  alt={sportdetail[3].field_title_sports}
                  className="img-fluid"
                />
                <figcaption>
                  {sportdetail[3].field_title_sports}
                </figcaption>
              </figure>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default SportsInfrastructure;