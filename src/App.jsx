import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
// import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/hotel/:id" element={<HotelDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
