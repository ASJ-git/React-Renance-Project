import Button from '../Button';

const FinancialCard = ({ text, srcset, src }) => {
  return (
    <div className={src ? 'financialCard' : 'financialCard noCard'}>
      <picture>
        <source media="(min-width:768px )" srcset={srcset} />
        <img src={src} alt="" />
      </picture>
      <h2>{text}</h2>
      <p>17 min • Blog</p>
      <div className="cardBtn">
        <Button bgColor="#eee" color="#000" text="Read more" />
      </div>
    </div>
  );
};

export default FinancialCard;
