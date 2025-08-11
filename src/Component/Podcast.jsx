import Button from './Button';

const Podcast = () => {
  return (
    <div className="stats">
      <div className="podcast stat">
        <div className="top">
          <p>Podcast</p>
          <a href="#">20 MIN</a>
        </div>
        <div className="text">
          <h3>
            How to create a <br />
            financial plan that works
          </h3>
        </div>
        <div className="btns">
          <Button text="Listen Now" color="#fff" bgColor="#550000" />
          <span style={{ backgroundColor: '#fff' }}>🎧</span>
        </div>
      </div>
      <div className="financial stat">
        <div className="profile">
          <img src="/financial Guy.png" alt="Sabbir" />
          <div className="title">
            <h4>Financial Plan</h4>
            <a href="#">ON TRACK</a>
          </div>
        </div>
        <div className="line">
          <a href="#"> Retirement</a>
          <a href="#"> Buying a house </a>
          <a href="#">Today</a>
        </div>
        <div className="worth">
          <h1>
            <span>$</span> 37,0154
          </h1>
          <p>
            Net worth today • <span>+0.5%</span>
          </p>
        </div>
      </div>
      <div className="client stat">
        <div className="profile">
          <img src="/sabbir.png" alt="Sabbir" />
          <div className="title">
            <h4>Sabbir A</h4>
            <p>Financail Coach</p>
          </div>
        </div>
        <div className="chat">
          <p className="sent">
            Hi Sabbir, I have a question <br />
            about my pension.
          </p>
          <p className="received">
            Sure! Would you rather talk
            <br />
            about it on a video call, or
            <br />
            chat here?
          </p>
        </div>
        <Button text="Instant Consultation" color="#fff" bgColor="#550000" />
      </div>
    </div>
  );
};

export default Podcast;
