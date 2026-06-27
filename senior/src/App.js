import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { useEffect } from 'react';

// Components
import Header from './components/Header/Header';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Footer from "./components/Footer/Footer";
import Login from './components/auth/Login';
import Register from './components/auth/Register';
// Pages
import Home from './pages/Home/Home';
import AllBooks from './pages/AllBooks/AllBooks';
import BookDetails from './pages/BookDetails/BookDetails';
import PersonaliseBook from './pages/PersonaliseBook/PersonaliseBook';
import Cart from './pages/Cart/Cart';
import GenerateStoryPage from './pages/GenerateStoryPageAI/GenerateStoryPageAI';
import InterActiveStorySelection from './pages/InterActiveStorySelection/InterActiveStorySelection';
import GenerateStory from './pages/GeneratedStory/GeneratedStory';
import StoryFlipBook from './pages/StoryFlipBook/StoryFlipBook';
import DrawYourStory from './pages/DrawYourStory/DrawYourStory';

// Story pages
import Story1 from './InteractiveStories/story1';
import Story2 from './InteractiveStories/story2';

import './App.css';

// Debug component to log routing
const RouteLogger = () => {
  const location = useLocation();
  const { currentUser } = useAuth();

  useEffect(() => {
    console.log('Route changed to:', location.pathname);
    console.log('User logged in:', !!currentUser);
    console.log('User data:', currentUser);
  }, [location.pathname, currentUser]);

  return null;
};

// Component to conditionally render Header and Footer
const Layout = ({ children }) => {
  const location = useLocation();
  const { currentUser } = useAuth();

  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  // Footer should only appear on these pages
  const footerPages = [
    "/",          // Home
    "/books",     // AllBooks
    "/cart",      // Cart
  ];

  // Also include dynamic book routes: /books/:slug and /books/:slug/personalise
  const showFooter =
    currentUser &&
    !isAuthPage &&
    (footerPages.includes(location.pathname) ||
      location.pathname.match(/^\/books\/[^/]+$/) ||            // BookDetails
      location.pathname.match(/^\/books\/[^/]+\/personalise$/) // PersonaliseBook
    );

  return (
    <div className="App">
      <RouteLogger />

      {currentUser && !isAuthPage && <Header />}

      <main className={isAuthPage ? "auth-page-main" : ""}>
        {children}
      </main>

      {showFooter && <Footer />}
    </div>
  );
};

// App Content with Routing Logic
const AppContent = () => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Layout>
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={!currentUser ? <Login /> : <Navigate to="/" replace />} 
        />
        <Route 
          path="/register" 
          element={!currentUser ? <Register /> : <Navigate to="/" replace />} 
        />

        {/* Protected Routes */}
        <Route 
          path="/" 
          element={<ProtectedRoute><Home /></ProtectedRoute>} 
        />
        <Route 
          path="/books" 
          element={<ProtectedRoute><AllBooks /></ProtectedRoute>} 
        />
        <Route
          path="/books/:slug"
          element={<ProtectedRoute><BookDetails /></ProtectedRoute>}
        />
        <Route
          path="/books/:slug/personalise"
          element={<ProtectedRoute><PersonaliseBook /></ProtectedRoute>}
        />
        <Route
          path="/cart"
          element={<ProtectedRoute><Cart /></ProtectedRoute>}
        />

        {/* Story / AI Pages */}
        <Route 
          path="/generate" 
          element={<ProtectedRoute><GenerateStoryPage /></ProtectedRoute>} 
        />
        <Route 
          path="/generated-story" 
          element={<ProtectedRoute><GenerateStory /></ProtectedRoute>} 
        />
        <Route 
          path="/interactive" 
          element={<ProtectedRoute><InterActiveStorySelection /></ProtectedRoute>} 
        />
        <Route 
          path="/story1" 
          element={<ProtectedRoute><Story1 /></ProtectedRoute>} 
        />
        <Route 
          path="/story2" 
          element={<ProtectedRoute><Story2 /></ProtectedRoute>} 
        />
        <Route 
          path="/story-flip/:storyId" 
          element={<ProtectedRoute><StoryFlipBook /></ProtectedRoute>} 
        />
             <Route 
          path="/draw-your-story" 
          element={<ProtectedRoute><DrawYourStory /></ProtectedRoute>} 
        />
 
        {/* Default redirect */}
        <Route path="*" element={<Navigate to={currentUser ? "/" : "/login"} replace />} />
      </Routes>
    </Layout>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppContent />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
