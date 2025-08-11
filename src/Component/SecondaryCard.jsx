import Button from './Button';
const SecondaryCard = ({ btnText, cardValue, cardText, about }) => {
  return (
    <div className="card secondary">
      <Button text={btnText} color="#550000" bgColor="#fdadff" />
      <h1> {cardValue}</h1>
      <p> {cardText}</p>
      <a href="#">{about}</a>
    </div>
  );
};

export default SecondaryCard;
