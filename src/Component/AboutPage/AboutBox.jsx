import InsightBox from '../InsightPage/InsightBox';

const AboutBox = () => {
  const boxItems = [
    {
      img: '/Asterisk 2.png',
      title: 'Simplicity',
      text: 'Change the paradigm that money is complicated',
    },
    {
      img: '/Flower.png',
      title: 'Personal Touch',
      text: 'Give our users a truly personal experience ',
    },
    {
      img: '/Butterfly.png',
      title: 'Expertise',
      text: 'Provide access to best-in-class knowledge',
    },
    {
      img: '/Summertime Sadness.png',
      title: 'Saftey',
      text: `Protect our user's data as if our own `,
    },
  ];
  return (
    <div className="insightBoxContainer-inner">
      {boxItems.map((boxItem, index) => (
        <div className="AboutBox-inner">
          <InsightBox
            key={index}
            img={boxItem.img}
            title={boxItem.title}
            text={boxItem.text}
          />
        </div>
      ))}
    </div>
  );
};

export default AboutBox;
