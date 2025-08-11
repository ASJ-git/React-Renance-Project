import InsightBox from './InsightBox';

const InsightBoxCon = () => {
  const boxItems = [
    {
      img: '/Asterisk 2.png',
      title: 'We show you our platform',
      text: 'Experience how we make the difference with our financial planning platform',
    },
    {
      img: '/Flower.png',
      title: 'We help to make case',
      text: 'Slide decks, ROI templates and contract: all readily available ',
    },
    {
      img: '/Butterfly.png',
      title: 'Congratulations!',
      text: 'We host an intro webinar to tell your employees and boost initial activation',
    },
    {
      img: '/Summertime Sadness.png',
      title: 'We show you our platform',
      text: 'Experience how we make the difference with our financial planning platform',
    },
  ];
  return (
    <div className="insightBoxContainer">
      <div className="text">
        <h1>
          We make it easy to get <br /> started right away
        </h1>
        <p>From demo to go-live in one week, continuous support after</p>
      </div>
      <div className="insightBoxContainer-inner">
        {boxItems.map((boxItem, index) => (
          <InsightBox
            key={index}
            img={boxItem.img}
            title={boxItem.title}
            text={boxItem.text}
          />
        ))}
      </div>
    </div>
  );
};

export default InsightBoxCon;
