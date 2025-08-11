const Button = ({ color, bgColor, text }) => {
  return (
    <p style={{ backgroundColor: bgColor }} className="btn-primary">
      <a style={{ color: color }} href="#">
        {text}
      </a>
    </p>
  );
};

export default Button;
