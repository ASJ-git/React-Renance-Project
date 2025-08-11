import Button from './Button';

const Hero = () => {
  return (
    <div className="container">
      <main className="hero-inner">
        <h1>
          All-in-one <br /> Financial Platform <br /> for Employees
        </h1>
        <p className="text">
          Your Employee's co-pilot for their entire financial life. Actionable
          insights into your financial health.
        </p>
        <Button bgColor="#405ff5" color="#f3f3f3" text="Get Demo Account" />
        <div className="click">
          <img src="/cursor.png" alt="" />
          <img src="/click.png" alt="" />
        </div>
      </main>
    </div>
  );
};

export default Hero;
