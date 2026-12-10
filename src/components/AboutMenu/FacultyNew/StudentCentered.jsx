import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import AboutStyle from '../../Style/AboutStyle.module.css';
import Container from 'react-bootstrap/Container';
import parse from 'html-react-parser';

const StudentCentered = ({ detail }) => {
  return (
    <section
      className={`${AboutStyle.studentCentered} ${CommonStyle.spaceTB}`}
    >
      <Container className="containerBoxed">
        <div
          className={`text-center ${AboutStyle.titleBlock} ${CommonStyle.titleBlock}`}
        >
          <h2 className="textBlack">
            {detail?.field_quote}
          </h2>

          <div className={AboutStyle.quote}>
            {detail?.body &&
              parse(
                detail.body.replace(
                  /<p><br\s*\/?>\s*&nbsp;<\/p>/gi,
                  ''
                )
              )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default StudentCentered;