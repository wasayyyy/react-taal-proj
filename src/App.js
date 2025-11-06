import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";
import { Provider, useSelector } from 'react-redux';
import { store } from './redux/store';
import { selectIsAuthenticated } from './redux/features/authSlice';
import { useDispatch } from 'react-redux';
import { refreshTokenThunk } from './redux/features/authSlice';

import { useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import NotFoundPage from "./pages/NotFoundPage";
import Leaderboard from "./pages/Leaderboard";
import Community from "./pages/Community";
import Shop from "./pages/Shop";
import Landing from "./pages/Landing";
import AutoLogout from './components/AutoLogout';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const location = useLocation();
  const navigate = useNavigate(); 
  const dispatch = useDispatch();

  useEffect(() => {
    console.log("Auth check in App:", isAuthenticated);
    // If not authenticated but we have a stored refresh token, try to refresh
    const hasStored = localStorage.getItem('refreshToken');
    if (!isAuthenticated && hasStored) {
      dispatch(refreshTokenThunk());
    }

    if (!isAuthenticated) {
      navigate('/');
    } else {
      navigate('/landing', { replace: true });
    }
  }, [isAuthenticated]);

  return (
    <AnimatePresence>
      <Navbar />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={ <PageWrapper> <LoginPage /> </PageWrapper>  } />
        <Route path="/signup" element={ <PageWrapper> <SignupPage /> </PageWrapper> } />
        <Route path="/landing" element={ <Landing /> } />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/community" element={<Community />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="bg-black min-h-screen font-sans">
          <AnimatedRoutes />
          {/* AutoLogout listens for user activity and logs out after inactivity */}
          <AutoLogout />
          <Footer />
          <Toaster position="top-right" reverseOrder={false} />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
