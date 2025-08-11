const Box = ({ img, text }) => {
  return (
    <div className="box">
      <img src={img} />
      <p>{text}</p>
    </div>
  );
};

export default Box;
