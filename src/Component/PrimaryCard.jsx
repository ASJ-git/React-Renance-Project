import Button from './Button';

const PrimaryCard = ({
  firstText,
  secondText,
  cardBg,
  bgColor,
  cardText,
  textColor,
  btnColor,
  BdColor,
  btnText,
  small,
}) => {
  return (
    <div
      style={{ backgroundColor: cardBg, border: `1px solid ${BdColor} ` }}
      className="card"
    >
      <h2 style={{ color: textColor }}> {cardText}</h2>
      <span style={{ color: '#550000' }}>
        {firstText} • {secondText}
      </span>
      <div className="btns">
        <Button text={btnText} color={btnColor} bgColor={bgColor} />
        {small ? (
          <span style={{ backgroundColor: btnColor }}>{small}</span>
        ) : null}
      </div>
    </div>
  );
};

export default PrimaryCard;
