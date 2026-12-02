import { Navigate, useLocation } from 'react-router';

// Usage: <Route path="/x" element={<PrivateRoute isAuthenticated={...}><Page /></PrivateRoute>} />
const PrivateRoute = ({ isAuthenticated, children }) => {
    const location = useLocation();
    if (isAuthenticated) return children;
    return <Navigate to="/login" replace state={{ from: location }} />;
};

export default PrivateRoute;
