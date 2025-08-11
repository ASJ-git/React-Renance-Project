import FinancialCard from './FinancialCard';

const FinancialInsight = () => {
  const cardItems = [
    {
      text: 'What is diversification and why is it smart?',
      srcset: '/FC1.png',
      src: '/sFC1.png',
    },
    { text: 'How to start investing: & steps', srcset: '/FC2.png' },
    {
      text: 'This is how employees make use of Renance',
      srcset: '/FC3.png',
    },
    {
      text: 'What is diversification and why is it smart?',
      srcset: '/FC4.png',
      src: '/sFC4.png',
    },
  ];
  return (
    <div className="financialInsight">
      <div>
        <h1>Financial insight</h1>
        <p>Read our latest insight</p>
      </div>
      <div className="financialCardCon">
        {cardItems.map((cardItem, index) => (
          <FinancialCard
            key={index}
            text={cardItem.text}
            srcset={cardItem.srcset}
            src={cardItem.src}
          />
        ))}
      </div>
    </div>
  );
};

export default FinancialInsight;
