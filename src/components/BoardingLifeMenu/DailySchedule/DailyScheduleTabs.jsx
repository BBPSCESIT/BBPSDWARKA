import React from 'react';
import BoardingStyle from '../../Style/BoardingLifeStyle.module.css';
import CommonStyle from '../../Style/CommonStyle.module.css';
import Container from 'react-bootstrap/Container';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import parse from "html-react-parser";

const DailyScheduleTabs = ({ subTitle, subDescription, tabData }) => {
  if (!tabData?.length) return null;

  return (
    <section
      className={
        'lightGreenBg weeklyCafeBlock ' +
        BoardingStyle.weeklyCafeBlock +
        ' ' +
        CommonStyle.spaceTB
      }
    >
      <Container className="containerBoxed">
        {/* Title */}
        <div
          className={
            'text-center textWhite ' +
            CommonStyle.titleBlock +
            ' ' +
            BoardingStyle.titleBlock
          }
        >
          <h2>{subTitle}</h2>
          <div
             
          /><p>{ parse(subDescription)}</p>
        </div>

        {/* Tabs */}
       <Tabs className="tabTheme">
  <TabList>
    {tabData.map((tab, index) => (
      <Tab key={index}>{tab.field_tab_title}</Tab>
    ))}
  </TabList>

  {tabData.map((tab, index) => (
    <TabPanel key={index}>
      <div className="table-responsive tabeTheme">
       

      
            {tab.view?.map((item, i) => (   // ✅ FIX
              parse(item.field_schedule_details)
            ))}
         
      </div>
    </TabPanel>
  ))}
</Tabs>

      </Container>
    </section>
  );
};

export default DailyScheduleTabs;
