import POMCard from '../POMCard';
import FinancialCard from './FinancialCard';
import FinancialInsight from './FinancialInsight';
import InsightBoxCon from './InsightBoxCon';
import InsightHero from './InsightHero';

const Insight = () => {
  return (
    <>
      <div className="container">
        <InsightHero />
        <InsightBoxCon />
        <FinancialInsight />
        <POMCard />
      </div>
    </>
  );
};

export default Insight;
