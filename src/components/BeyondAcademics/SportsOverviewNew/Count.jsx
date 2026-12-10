import React from 'react';
import CommonStyle from '../../Style/CommonStyle.module.css';
import BoardingLifeStyle from '../../Style/BoardingLifeStyle.module.css';
import Container from 'react-bootstrap/Container';
import parse from 'html-react-parser';

const Count = ({contdata} ) => {
  return (
    <section className={`counter ${BoardingLifeStyle.counterBlock} ${CommonStyle.spaceTB}`}>
      <Container className="containerBoxed">
        <div className={'row'}>
            {contdata?.map((item,index) => (
            <div className={'col-lg-3 col-6'}> 
                <div className={BoardingLifeStyle.item}> 
                    <h3>{item?.field_number_statistics}</h3>
                    <p>{parse(item?.field_title_statistics)}</p>
                </div>
            </div>
           ))}
        </div>
      </Container>
    </section>
  );
};

export default Count;