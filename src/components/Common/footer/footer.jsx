import React from 'react';
import Contact from './Contact.jsx';
import ConnectWithUs from './ConnectWithUs.jsx';
import Yoga from './Yoga.jsx';
import FooterMenu from './FooterMenu.jsx';

const Footer = React.memo(()  => {
  return (
    <>
      {/* <Contact></Contact> */}
      <ConnectWithUs></ConnectWithUs>
      <Yoga></Yoga>
      <FooterMenu></FooterMenu>
    </>
    );
})     
export default Footer;