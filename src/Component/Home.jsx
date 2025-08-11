import Hero from './Hero';
import BoxContainer from './BoxContainer';
import PrimaryCard from './PrimaryCard';
import SecondaryCard from './SecondaryCard';
import Button from './Button';
 import POMCard from './POMCard';
 import Accordion from './Accordion';
import Podcast from './Podcast';
import { FaCheck, FaRegStar } from 'react-icons/fa';
import PriceOfferCards from './PriceOfferCards';

const Home = () => {
  return (
    <>
      <Hero />
      <div className="container">
        <Podcast />
        <div className="ratings">
          <span>
            <FaRegStar /> <p> 9/10 employee rating for Equip</p>
          </span>
          <span>
            <FaCheck /> <p>Higher well-being benefits</p>
          </span>
        </div>
      </div>
      <BoxContainer />
      <div className="container">
        <section className="combo">
          <div className="text-area">
            <h1>On-demand access to your financial coach</h1>
            <p>Personal indepent and fully certified experts.</p>
          </div>
          <img src="/3combo.png" />
        </section>
      </div>
      <div className="container">
        <div className="blogs">
          <div className="blogs-inner">
            <h1>Blogs, Podcasts & Workshops</h1>
            <p>
              Improving financial literacy by making money as simple as possible
            </p>
            <Button text="Take A Test" bgColor="#405ff5" color="#f3f3f3" />
          </div>
          <div className="cards-container">
            <PrimaryCard
              firstText="5 min"
              secondText="Blog"
              cardBg="#ffdc69"
              bgColor="#fa7353"
              BdColor="#ffc300"
              cardText="Top tips for buying a house"
              textColor="#550000"
              btnColor="#fff"
              btnText="Read More"
            />
            <SecondaryCard
              cardText="Review financial situation & progress on savings plan"
              cardValue="10X"
              btnText="PRODUCTIVITY"
              about="About Productivity"
            />
            <SecondaryCard
              cardText="Review financial situation & progress on savings plan"
              cardValue="80%"
              btnText="RETENTION"
              about="About Retention"
            />
            <PrimaryCard
              firstText="20 min"
              secondText="Podcast"
              cardBg="#fa7353 "
              bgColor="#550000"
              BdColor="#f9562f"
              cardText=" Pension made simple"
              btnColor="#fff"
              textColor=" #fff"
              btnText="Listen Now"
              small="🎧"
            />
          </div>
        </div>
      </div>
      <div className="container">
        <PriceOfferCards />
      </div>
      <div className="container">
        <div className="FAQs">
          <h1>Frequently Asked Questions</h1>
          <Accordion />
        </div>
      </div>
      <div className="container">
        <POMCard />
      </div>
    </>
  );
};

export default Home;
