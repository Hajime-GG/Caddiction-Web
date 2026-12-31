import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Events from "./pages/Events";
import Team from "./pages/Team";
import Member from "./pages/Member";
import Join from "./pages/Join";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-main)] transition-colors duration-300">

        <Navbar />
<ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/team" element={<Team />} />
          
          <Route path="/join" element={<Join />} />
        </Routes>

        <Footer />

      </div>
    </BrowserRouter>
  );
}