import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/login'; // .jsx se importa sin extensión
import Registrar from './pages/Registrar';  
import Pagina from './pages/Pagina'; // Cambiado a pages/
import ProtectedRoute from './pages/ProtectedRoute'; // Cambiado a pages/

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registrar" element={<Registrar />} />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Pagina />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;