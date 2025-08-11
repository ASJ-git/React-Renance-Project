import Box from './Box';
const BoxContainer = () => {
  return (
    <section className="container ">
      <div className="boxContainer">
        <h1>
          Give Your Employees <br /> Financial Freedom
        </h1>
        <div className="boxContainer-inner">
          <Box
            img="/Asterisk 2.png"
            text="Actionable insight into your financial health"
          />
          <Box img=" /Flower.png" text="Blogs,podcasts & workshops" />
          <Box
            img=" /Butterfly.png"
            text=" On-demand access to your financial coach"
          />
        </div>
      </div>
    </section>
  );
};

export default BoxContainer;
