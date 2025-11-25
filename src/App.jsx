import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProgressProvider } from './contexts/ProgressContext';

// Pages (we'll create these)
import LandingPage from './components/home/LandingPage';
import LoginPage from './components/auth/LoginPage';
import Dashboard from './components/dashboard/Dashboard';
import LessonList from './components/lessons/LessonList';
import LessonDetail from './components/lessons/LessonDetail';
import QuizPage from './components/quiz/QuizPage';
import ProfilePage from './components/profile/ProfilePage';
import SubscriptionPage from './components/subscription/SubscriptionPage';
import StorePage from './components/store/StorePage';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />

      <Route path="/lessons" element={
        <ProtectedRoute>
          <LessonList />
        </ProtectedRoute>
      } />

      <Route path="/lesson/:id" element={
        <ProtectedRoute>
          <LessonDetail />
        </ProtectedRoute>
      } />

      <Route path="/quiz/:id" element={
        <ProtectedRoute>
          <QuizPage />
        </ProtectedRoute>
      } />

      <Route path="/profile" element={
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      } />

      <Route path="/store" element={
        <ProtectedRoute>
          <StorePage />
        </ProtectedRoute>
      } />

      <Route path="/subscription" element={
        <ProtectedRoute>
          <SubscriptionPage />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <ProgressProvider>
          <AppRoutes />
        </ProgressProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
