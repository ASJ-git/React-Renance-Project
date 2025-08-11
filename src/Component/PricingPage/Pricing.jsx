import Accordion from '../Accordion';
import POMCard from '../POMCard';
import PriceOfferCards from '../PriceOfferCards';
import PriceTable from './PriceTable';
import PricingHero from './PricingHero';

const Pricing = () => {
  return (
    <div className="container">
      <PricingHero />
      <PriceTable />
      <PriceOfferCards />
      <div className="FAQs">
        <h1>Frequently Asked Questions</h1>
        <Accordion />
      </div>
      <POMCard />
    </div>
  );
};

export default Pricing;
