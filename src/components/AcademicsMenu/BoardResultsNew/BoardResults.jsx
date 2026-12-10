import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import resultUser from '../../../assets/images/resultUser.jpg';
import parse from 'html-react-parser';
import constants from '../../../services/constants.js';
const BoardResults = ({data}) => {
  const yearResult = data?.view || [];
  return (
    <div className={`${AboutStyle.boardResultsList} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={`text-center ${CommonStyle.titleBlock}`}>
          <h2 className="textBlack">{parse(data?.field_board_results_years || 'Board Results')}</h2>
          {parse(data?.body || '')}
        </div>

        <div className="row">
          {yearResult && yearResult.length > 0 &&
            yearResult.map((result, index) => (
              <div className="col-lg-4" key={index}>
                <div className={AboutStyle.resultBlock}>
                  <figure className={AboutStyle.imgBlock}>
                    <img
                      src={`${constants.Image_BASE_URL}${result?.field_upload_photo_board || ''}`}
                      alt={result?.field_name_board || 'Student'}
                      className="img-fluid"
                    />
                  </figure>

                  <div className={AboutStyle.content}>
                    <h3>{result?.field_name_board || 'Student'}</h3>
                    <p>{result?.field_class_board || 'Class'}</p>

                    <div className={AboutStyle.percentage}>
                      {result?.field_percentage_board || '98.80%'}
                    </div>
                  </div>
                </div>
              </div>
            ))
          }

        </div>
      </Container>
    </div>
  );
};

export default BoardResults;