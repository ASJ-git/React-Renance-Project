import React from 'react';
import { Link } from 'react-router-dom';

const PageNotFound = () => {
  return (
    <div className="PageNotFound">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <Link to="/">Home Page</Link>
    </div>
  );
};

export default PageNotFound;
