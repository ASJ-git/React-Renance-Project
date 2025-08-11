import PriceCard from './PriceCard';
const PriceOfferCards = () => {
  return (
    <div className="PriceCard-inner">
      <div className="text">
        <h1>No one-size-fits-all</h1>
        <p>We always have a plan that suits you and your company</p>
      </div>
      <div className="PriceCard-wrapper">
        <PriceCard
          btn1BgColor="#fdadff"
          btn1TextColor="#550000"
          btn1Text="ALL IN"
          price="$60"
          rate="true"
          discription="Give all your employees access to Equip for a fixed price, regardless of
          use."
          specifics={[
            'No threshold for employees to start',
            'Unlimited 1:1 sessions with financial experts; unlimited chat',
            'Access to the Equip platform',
            'Dedicated Customer Success support for optimal engagement',
          ]}
        />
        <PriceCard
          btn1BgColor="#ffdc69"
          btn1TextColor="#550000"
          btn1Text="NO CURE, NO PAY"
          price="$175"
          rate="true"
          discription="Give all your employees access to Equip for a fixed price, regardless of
          use."
          specifics={[
            'Only pay for usage',
            'Two 1:1 sessions with financial experts per year; unlimited chat',
            'Access to the Equip platform',
            'Dedicated Customer Success support for optimal engagement',
          ]}
          btn2BgColor="#405ff5"
          btn2TextColor="#fff"
        />
        <PriceCard
          btn1BgColor="#fa7353"
          btn1TextColor="#550000"
          btn1Text="CUSTOM"
          price="Custom"
          discription="Give all your employees access to Equip for a fixed price, regardless of
          use."
          specifics={['Pricing', 'Subscription type', 'Features', 'Workshops']}
        />
      </div>
    </div>
  );
};

export default PriceOfferCards;
