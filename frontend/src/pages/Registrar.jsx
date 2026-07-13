import './registrar.css';
import imgflor from '../img/flores.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api'; // Asegúrate de tener este servicio

function Registrar() {  
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        password: '',
        confirmPassword: '',
        telefono: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        
        if (formData.password !== formData.confirmPassword) {
            setError('Las contraseñas no coinciden');
            setLoading(false);
            return;
        }

        if (formData.password.length < 6) {
            setError('La contraseña debe tener al menos 6 caracteres');
            setLoading(false);
            return;
        }

        if (!formData.email.includes('@')) {
            setError('Ingresa un email válido');
            setLoading(false);
            return;
        }

        try {
            const response = await authAPI.register(
                formData.nombre,
                formData.email,
                formData.password,
                formData.telefono
            );

            if (response.data.success) {
                alert('✅ Registro exitoso. Ahora puedes iniciar sesión.');
                navigate('/login'); // Redirige al login
            }
        } catch (error) {
            console.error('Error en registro:', error);
            setError(error.response?.data?.error || 'Error en el registro. Intenta nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='contenedor-registrar'>
            <form onSubmit={handleSubmit}>
                <img className='imagen-registro' src={imgflor} alt="imagen registro" />
                
                <div className='contenedor-inputs-registrar'>
                    <h2 className='titulo-registrar'>Regístrate</h2>
                    
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    <label className='label-registro' htmlFor="nombre">Nombre</label> 
                    <input 
                        className='registro-input' 
                        type="text" 
                        name="nombre"
                        placeholder='Nombre Completo' 
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                    /> 
                    
                    <label className='label-registro' htmlFor="email">Correo</label>
                    <input 
                        className='registro-input' 
                        type="email" 
                        name="email"
                        placeholder='Correo Electrónico' 
                        value={formData.email}
                        onChange={handleChange}
                        required
                    /> 
                    
                    <label className='label-registro' htmlFor="password">Contraseña</label>
                    <input 
                        className='registro-input' 
                        type="password" 
                        name="password"
                        placeholder='Contraseña' 
                        value={formData.password}
                        onChange={handleChange}
                        required
                    /> 
                    
                    <label className='label-registro' htmlFor="confirmPassword">Repetir Contraseña</label>
                    <input 
                        className='registro-input' 
                        type="password" 
                        name="confirmPassword"
                        placeholder='Repetir Contraseña' 
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                    
                    <label className='label-registro' htmlFor="telefono">Teléfono</label>
                    <input 
                        className='registro-input' 
                        type="tel" 
                        name="telefono"
                        placeholder='+57' 
                        value={formData.telefono}
                        onChange={handleChange}
                    />
                    
                    <button 
                        className='btn-registrar' 
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Registrando...' : 'Registrarse'}
                    </button>
                    
                    <div className="text-center mt-3">
                        <Link to="/login" className="link-login">
                            ¿Ya tienes cuenta? Inicia sesión aquí
                        </Link>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default Registrar;