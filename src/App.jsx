import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./components/HomePage/Homepage.jsx";
import Login from "./components/Login/Login.jsx";
import Header from "./components/HomePage/Header.jsx";
import Footer from "./components/HomePage/Footer.jsx";
import Register from "./components/Register/Register.jsx";

function App() {
  return (
    <Router>
      {/* fixed header visible on every route */}
      <div className="fixed inset-x-0 top-0 z-50">
        <Header />
      </div>

      {/* main content needs top/bottom padding so it's not hidden behind the fixed header/footer */}
      <div className="pt-20 pb-24">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>

      {/* fixed footer visible on every route */}
      <div className="fixed inset-x-0 bottom-0 z-40">
        <Footer />
      </div>
    </Router>
  );
}

export default App;
