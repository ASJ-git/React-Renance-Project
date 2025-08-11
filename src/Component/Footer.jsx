import { FaCamera, FaTwitter } from 'react-icons/fa';
import Button from './Button';

const Footer = () => {
  return (
    <footer className="container">
      <div className="footer-inner">
        <div className="demo">
          <h1>Become one of our success stories</h1>
          <p>
            Ready to empower your customers and boost your sales with payment
            solutions?
          </p>
          <Button text="Get Demo Account" bgColor="#405ff5" color="#f3f3f3" />
        </div>
        <div className="for">
          <div className="Support">
            <h2>For Support</h2>
            <ul>
              <li>
                <a href="#">Products</a>
              </li>
              <li>
                <a href="#">Requests a demo</a>
              </li>
              <li>
                <a href="#">Case study</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
            </ul>
          </div>
          <div className="Business">
            <h2>For Business</h2>
            <ul>
              <li>
                <a href="#">Merchant Support</a>
              </li>
              <li>
                <a href="#">Sell with Pikky</a>
              </li>
              <li>
                <a href="#">Developers portal</a>
              </li>
              <li>
                <a href="#">Operational status</a>
              </li>
              <li>
                <a href="#"> Platforms and partners </a>
              </li>
              <li>
                <a href="#"> Partner program</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="copyrights">
        <p>&copy; All rights by Resimpl</p>
        <ul className="terms">
          <li>
            <a href="#"> Terms & Conditions</a>
          </li>
          <li>
            <a href="#"> Privacy Policy</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">
              <FaCamera />
            </a>
          </li>
          <li>
            <a href="#">
              <FaTwitter />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
