import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CookNow from './pages/CookNow';
import QuickCook from './pages/QuickCook';
import MoodCook from './pages/MoodCook';
import FixDish from './pages/FixDish';
import HostelMode from './pages/HostelMode';
import RecipeRemix from './pages/RecipeRemix';
import StepByCook from './pages/StepByCook';
import AboutUs from './pages/AboutUs';
import Fav from './pages/Fav';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ToastContainer } from './components/Toast';
import { useToast } from './hooks/useToast';

function App() {
  const { toasts, removeToast } = useToast();

  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cook-now" element={<CookNow />} />
          <Route path="/quick-cook" element={<QuickCook />} />
          <Route path="/mood-cook" element={<MoodCook />} />
          <Route path="/fix-dish" element={<FixDish />} />
          <Route path="/hostel-mode" element={<HostelMode />} />
          <Route path="/remix" element={<RecipeRemix />} />
          <Route path="/cook/:id" element={<StepByCook />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/fav" element={<Fav />} />
        </Routes>
        <Footer />
        <ScrollToTop />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </Router>
  );
}

export default App;
