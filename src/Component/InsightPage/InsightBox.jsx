const InsightBox = ({ img, title, text }) => {
  return (
    <div className="insightBox">
      <img src={img} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
};

export default InsightBox;
