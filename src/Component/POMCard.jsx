import React from 'react';
import Button from './Button';

const POMCard = () => {
  return (
    <div className="POMCard">
      <div className="POMCard-inner">
        <h1>Your Employees Financial Peace-of-mind</h1>
        <p>Built for everyone. Irrespective of age, salary or wealth.</p>
        <Button text="Schedule A Demo" bgColor="#405ff5" color="#f3f3f3" />
      </div>
    </div>
  );
};

export default POMCard;
