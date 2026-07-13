
import './login.css';
import Loginimg from '../img/login.png';
import { Link, useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Por favor completa todos los campos');
      return;
    }

    setLoading(true);
    setError('');

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      navigate('/'); 
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="container-ingresar d-flex flex-column flex-md-row vh-100">
      <div className="formulario-ingreso d-flex flex-column align-items-center justify-content-center p-4 p-md-5">
        <form className="w-100 text-center" onSubmit={handleSubmit}>
          <h2 className='titulo-ingresar mb-4'>Ingresa a tu cuenta</h2>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <div className="text-start">
            <label className='input-titulos'>Email</label>
            <input 
              className='form-control mb-3' 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              required
            />

            <label className='input-titulos'>Contraseña</label>
            <div className="position-relative">
              <input
                className='form-control'
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Tu contraseña"
                required
              />
              <span
                className="icono-ojo position-absolute end-0 top-50 translate-middle-y me-3"
                onClick={() => setShowPassword(!showPassword)}
                style={{ cursor: 'pointer' }}
              >
                {showPassword 
                  ? <AiOutlineEye className='ojo' /> 
                  : <AiOutlineEyeInvisible className='ojo' />}
              </span>
            </div>
          </div>

          <button 
            className='btn btn-primary w-100 mt-4' 
            disabled={loading}
            style={{ height: '50px' }}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Iniciando sesión...
              </>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
          
          <div className="mt-3">
            <Link to="/registrar" className='link-registrar'>
              ¿No tienes cuenta? Regístrate aquí
            </Link>
          </div>
        </form>
      </div>

      <div className="imagen-contenedor w-100 w-md-75 h-100">
        <img 
          src={Loginimg} 
          alt="Login" 
          className="imagen-login img-fluid w-100 h-100 object-fit-contain" 
        />
      </div>
    </div>
  );
}

export default Login;