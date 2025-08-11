import { FaRegCheckCircle } from 'react-icons/fa';
import Button from './Button';
const PriceCard = ({
  btn1BgColor,
  btn1TextColor,
  btn1Text,
  price,
  rate,
  discription,
  specifics,
  btn2BgColor = '#ddd',
  btn2TextColor = '#000',
}) => {
  return (
    <div className="PriceCard">
      <Button bgColor={btn1BgColor} color={btn1TextColor} text={btn1Text} />
      <div className="price">
        <h1>{price}</h1>
        {rate ? (
          <p>
            Per emplyee <br /> Per year
          </p>
        ) : null}
      </div>
      <p className="discription">{discription}</p>
      <ul>
        {specifics.map((detail) => (
          <li key={crypto.randomUUID()}>
            <FaRegCheckCircle /> {detail}
          </li>
        ))}
      </ul>
      <Button
        bgColor={btn2BgColor}
        color={btn2TextColor}
        text="Talk To Sales"
      />
    </div>
  );
};

export default PriceCard;
