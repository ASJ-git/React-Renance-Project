import './App.css';
import Navbar from './Component/Navbar';
import Home from './Component/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './Component/Footer';
import PageNotFound from './PageNotFound';
import Insight from './Component/InsightPage/Insight';
import Pricing from './Component/PricingPage/Pricing';
import About from './Component/AboutPage/About';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/insight" element={<Insight />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
