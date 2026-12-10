import React from "react";

const Error = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      flexDirection: 'column',
    }}>
      <h2 style={{color: 'red'}}>Something went wrong!</h2>
      <p>We're sorry, but we couldn't load the page content.</p>
      <p>Please try again later.</p>
    </div>
  );
};

export default Error;
