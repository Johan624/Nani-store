import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

// ✅ PRIMERO definir app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: false
}));
app.use(express.json());

// Conexión a MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'nanistore'
});

// Conectar a la base de datos
db.connect((err) => {
    if (err) {
        console.error('❌ Error conectando a MySQL:', err);
        return;
    }
    console.log('Conectado a MySQL - Base:', process.env.DB_NAME);
});

// ==================== RUTAS DE AUTENTICACIÓN ====================

// Registro de usuario
app.post('/api/registro', async (req, res) => {
    const { nombre, email, password, telefono } = req.body;

    try {
        // Verificar si el usuario ya existe
        const checkUser = 'SELECT * FROM usuarios WHERE email = ?';
        db.query(checkUser, [email], async (err, results) => {
            if (err) {
                console.error('Error en registro:', err);
                return res.status(500).json({ error: 'Error del servidor' });
            }
            
            if (results.length > 0) {
                return res.status(400).json({ error: 'El usuario ya existe' });
            }

            // Encriptar contraseña
            const hashedPassword = await bcrypt.hash(password, 10);

            // Insertar nuevo usuario
            const insertUser = 'INSERT INTO usuarios (nombre, email, password, telefono) VALUES (?, ?, ?, ?)';
            db.query(insertUser, [nombre, email, hashedPassword, telefono], (err, result) => {
                if (err) {
                    console.error('Error creando usuario:', err);
                    return res.status(500).json({ error: 'Error creando usuario' });
                }
                
                res.json({ 
                    success: true,
                    message: 'Usuario registrado exitosamente',
                    userId: result.insertId 
                });
            });
        });
    } catch (error) {
        console.error('Error en registro:', error);
        res.status(500).json({ error: 'Error del servidor' });
    }
});

// Login de usuario
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    const query = 'SELECT * FROM usuarios WHERE email = ? AND activo = TRUE';
    db.query(query, [email], async (err, results) => {
        if (err) {
            console.error('Error en login:', err);
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        if (results.length === 0) {
            return res.status(400).json({ error: 'Usuario no encontrado' });
        }

        const user = results[0];

        // Verificar contraseña
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({ error: 'Contraseña incorrecta' });
        }

        // Actualizar último login
        const updateLogin = 'UPDATE usuarios SET ultimo_login = CURRENT_TIMESTAMP WHERE id = ?';
        db.query(updateLogin, [user.id]);

        // Crear token
        const token = jwt.sign(
            { 
                userId: user.id, 
                email: user.email, 
                nombre: user.nombre,
                rol: user.rol 
            },
            process.env.JWT_SECRET || 'clave_secreta_por_defecto',
            { expiresIn: '7d' }
        );

        res.json({
            success: true,
            message: 'Login exitoso',
            token,
            user: {
                id: user.id,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol,
                telefono: user.telefono
            }
        });
    });
});

// Ruta para verificar token
app.get('/api/verify', (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ valid: false, error: 'Token requerido' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'clave_secreta_por_defecto');
        res.json({ valid: true, user: decoded });
    } catch (error) {
        res.status(401).json({ valid: false, error: 'Token inválido' });
    }
});

// ==================== RUTAS DE PRODUCTOS ====================

// Obtener todos los productos
app.get('/api/productos', (req, res) => {
    const query = `
        SELECT 
            p.*,
            c.nombre as categoria_nombre,
            c.icono as categoria_icono
        FROM productos p
        LEFT JOIN categorias c ON p.categoria_id = c.id
        WHERE p.activo = TRUE
        ORDER BY p.destacado DESC, p.created_at DESC
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error obteniendo productos:', err);
            return res.status(500).json({ error: 'Error del servidor' });
        }

        res.json(results);
    });
});

// Obtener productos por categoría
app.get('/api/productos/categoria/:categoriaId', (req, res) => {
    const categoriaId = req.params.categoriaId;
    
    let query = `
        SELECT 
            p.*,
            c.nombre as categoria_nombre,
            c.icono as categoria_icono
        FROM productos p
        LEFT JOIN categorias c ON p.categoria_id = c.id
        WHERE p.activo = TRUE
    `;

    if (categoriaId !== 'todos') {
        query += ` AND p.categoria_id = ?`;
    }

    query += ` ORDER BY p.destacado DESC`;

    db.query(query, categoriaId !== 'todos' ? [categoriaId] : [], (err, results) => {
        if (err) {
            console.error('Error obteniendo productos:', err);
            return res.status(500).json({ error: 'Error del servidor' });
        }

        res.json(results);
    });
});

// Obtener categorías
app.get('/api/categorias', (req, res) => {
    const query = 'SELECT * FROM categorias WHERE activa = TRUE ORDER BY nombre';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error obteniendo categorías:', err);
            return res.status(500).json({ error: 'Error del servidor' });
        }
        res.json(results);
    });
});

// Obtener un producto específico
app.get('/api/productos/:id', (req, res) => {
    const productId = req.params.id;
    
    const query = `
        SELECT 
            p.*,
            c.nombre as categoria_nombre,
            c.icono as categoria_icono
        FROM productos p
        LEFT JOIN categorias c ON p.categoria_id = c.id
        WHERE p.id = ? AND p.activo = TRUE
    `;

    db.query(query, [productId], (err, results) => {
        if (err) {
            console.error('Error obteniendo producto:', err);
            return res.status(500).json({ error: 'Error del servidor' });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.json(results[0]);
    });
});

// ==================== MIDDLEWARE DE AUTENTICACIÓN ====================

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token requerido' });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'clave_secreta_por_defecto', (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Token inválido' });
        }
        req.user = user;
        next();
    });
};

// ==================== RUTAS PROTEGIDAS ====================

// Ruta de ejemplo protegida
app.get('/api/perfil', authenticateToken, (req, res) => {
    res.json({ 
        message: 'Esta es una ruta protegida',
        user: req.user 
    });
});

// ==================== RUTA DE PRUEBA ====================

// Ruta de prueba
app.get('/api', (req, res) => {
    res.json({ 
        message: 'API de Tienda de Ropa funcionando!',
        database: process.env.DB_NAME,
        timestamp: new Date().toISOString()
    });
});

// ==================== INICIAR SERVIDOR ====================

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Base de datos: ${process.env.DB_NAME}`);
});