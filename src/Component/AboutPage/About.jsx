import Accordion from '../Accordion';
import POMCard from '../POMCard';
import AboutBox from './AboutBox';
import AboutHero from './AboutHero';
import AboutTeam from './AboutTeam';

const About = () => {
  return (
    <div className="container">
      <AboutHero />
      <AboutBox />
      <AboutTeam/>
      <div className="FAQs">
        <h1>Frequently Asked Questions</h1>
        <Accordion />
      </div>
      <POMCard />
    </div>
  );
};

export default About;
