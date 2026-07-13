import { useState, useEffect } from "react";
import { CgMenu } from "react-icons/cg";
import logop from '../img/LOGO.png';
import './pagina.css';
import { PiPantsFill } from "react-icons/pi";
import { GiLargeDress, GiNecklaceDisplay, GiRunningShoe } from "react-icons/gi";
import { RiTShirtFill } from "react-icons/ri";
import { FaTshirt } from "react-icons/fa";
import { FaCartPlus, FaUser, FaRightFromBracket } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { IoExitOutline } from "react-icons/io5";

function Pagina() {    
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [carrito, setCarrito] = useState([]);
    const [categoriaActiva, setCategoriaActiva] = useState('todos');
    const [carritoAbierto, setCarritoAbierto] = useState(false);
    const [tallasSeleccionadas, setTallasSeleccionadas] = useState({});
    const [procesandoCompra, setProcesandoCompra] = useState(false);
    const [compraExitosa, setCompraExitosa] = useState(false);
    const [animacionCompra, setAnimacionCompra] = useState(false);
    const [usuarioLogueado, setUsuarioLogueado] = useState(null);
    const [menuUsuarioAbierto, setMenuUsuarioAbierto] = useState(false);

    // Datos iniciales de productos
    const productosIniciales = [
        { 
            id: 1, 
            nombre: 'Jeans Slim Fit', 
            precio: 45.99, 
            categoria: 'jeans', 
            imagen: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400', 
            tallas: [
                { talla: 'S', stock: 5 },
                { talla: 'M', stock: 3 },
                { talla: 'L', stock: 2 }
            ] 
        },
        { 
            id: 2, 
            nombre: 'Vestido Floral Verano', 
            precio: 65.50, 
            categoria: 'vestidos', 
            imagen: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400', 
            tallas: [
                { talla: 'XS', stock: 4 },
                { talla: 'S', stock: 6 },
                { talla: 'M', stock: 3 }
            ] 
        },
        { 
            id: 3, 
            nombre: 'Blusa de Seda Elegante', 
            precio: 35.75, 
            categoria: 'blusas', 
            imagen: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400', 
            tallas: [
                { talla: 'S', stock: 2 },
                { talla: 'M', stock: 4 },
                { talla: 'L', stock: 1 }
            ] 
        },
        { 
            id: 7, 
            nombre: 'Zapatos Deportivos Running', 
            precio: 89.99, 
            categoria: 'calzado', 
            imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 
            tallas: [
                { talla: '36', stock: 3 },
                { talla: '38', stock: 5 },
                { talla: '40', stock: 2 },
                { talla: '42', stock: 1 }
            ] 
        },
        { 
            id: 6, 
            nombre: 'Collar Dorado Elegante', 
            precio: 22.50, 
            categoria: 'joyeria', 
            imagen: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400', 
            tallas: [
                { talla: 'Única', stock: 10 }
            ] 
        }
    ];

    // Estado para productos que se actualiza con el stock
    const [productos, setProductos] = useState(productosIniciales);

    // Verificar si hay usuario logueado al cargar el componente
    useEffect(() => {
        const verificarAutenticacion = () => {
            const token = localStorage.getItem('token');
            const usuario = localStorage.getItem('usuario');
            
            if (token && usuario) {
                setUsuarioLogueado(JSON.parse(usuario));
            }
        };
        
        verificarAutenticacion();
    }, []);

    // Función para cerrar sesión
    const cerrarSesion = async () => {
        try {
            const token = localStorage.getItem('token');
            
            if (token) {
                await fetch('/api/logout', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
            }
            
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            setUsuarioLogueado(null);
            setMenuUsuarioAbierto(false);
            window.location.href = '/login';
            
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            setUsuarioLogueado(null);
            window.location.href = '/login';
        }
    };

    // Función para iniciar sesión
    const iniciarSesion = () => {
        window.location.href = '/login';
    };

    // Cerrar menú de usuario cuando se hace click fuera de él
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuUsuarioAbierto && !event.target.closest('.usuario-contenedor')) {
                setMenuUsuarioAbierto(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [menuUsuarioAbierto]);

    const categorias = [
        { id: 'todos', nombre: 'Todos los Productos', icono: '📦' },
        { id: 'jeans', nombre: 'Jeans', icono: <PiPantsFill /> },
        { id: 'vestidos', nombre: 'Vestidos', icono: <GiLargeDress /> },
        { id: 'blusas', nombre: 'Blusas', icono: <RiTShirtFill /> },
        { id: 'camisetas', nombre: 'Camisetas', icono: <FaTshirt /> },
        { id: 'shorts', nombre: 'Shorts', icono: <PiPantsFill /> },
        { id: 'joyeria', nombre: 'Joyeria', icono: <GiNecklaceDisplay /> },
        { id: 'calzado', nombre: 'Calzado', icono: <GiRunningShoe /> }
    ];

    // Función para calcular el stock total de un producto
    const calcularStockTotal = (producto) => {
        return producto.tallas.reduce((total, tallaInfo) => total + tallaInfo.stock, 0);
    };

    // Función para obtener el stock de una talla específica
    const obtenerStockTalla = (producto, talla) => {
        const tallaInfo = producto.tallas.find(t => t.talla === talla);
        return tallaInfo ? tallaInfo.stock : 0;
    };
   
    const seleccionarTalla = (productoId, talla) => {
        setTallasSeleccionadas(prev => ({
            ...prev,
            [productoId]: talla
        }));
    };

    const obtenerTallaSeleccionada = (productoId) => {
        return tallasSeleccionadas[productoId] || null;
    };

    // Función para actualizar el stock cuando se agrega al carrito
    const actualizarStock = (productoId, talla, cantidad) => {
        setProductos(prevProductos => 
            prevProductos.map(producto => {
                if (producto.id === productoId) {
                    const nuevasTallas = producto.tallas.map(t => 
                        t.talla === talla 
                            ? { ...t, stock: Math.max(0, t.stock - cantidad) }
                            : t
                    );
                    return { ...producto, tallas: nuevasTallas };
                }
                return producto;
            })
        );
    };

    const agregarAlCarrito = (producto) => {
        const tallaSeleccionada = obtenerTallaSeleccionada(producto.id);
        
        if (!tallaSeleccionada && producto.tallas.length > 1) {
            alert(`Por favor selecciona una talla para ${producto.nombre}`);
            return;
        }

        const tallaFinal = tallaSeleccionada || (producto.tallas.length === 1 ? producto.tallas[0].talla : null);
        
        if (!tallaFinal) {
            alert(`Por favor selecciona una talla para ${producto.nombre}`);
            return;
        }

        const tallaInfo = producto.tallas.find(t => t.talla === tallaFinal);
        if (tallaInfo.stock <= 0) {
            alert(`Lo sentimos, la talla ${tallaFinal} está agotada`);
            return;
        }

        // Actualizar el stock inmediatamente
        actualizarStock(producto.id, tallaFinal, 1);

        setCarrito(prev => {
            const existe = prev.find(item => item.id === producto.id && item.talla === tallaFinal);
            if (existe) {
                if (existe.cantidad >= tallaInfo.stock) {
                    alert(`No hay suficiente stock. Máximo disponible: ${tallaInfo.stock}`);
                    return prev;
                }
                return prev.map(item =>
                    item.id === producto.id && item.talla === tallaFinal
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }
            return [...prev, { 
                ...producto, 
                cantidad: 1, 
                talla: tallaFinal 
            }];
        });
    };

    // Función para procesar la compra y actualizar stocks definitivamente
    const procesarCompra = async () => {
        if (carrito.length === 0) return;
        
        setProcesandoCompra(true);
        setAnimacionCompra(true);

        try {
            // Aquí normalmente enviarías la compra al backend
            // Por ahora solo simulamos el proceso
            
            // Los stocks ya se actualizaron cuando se agregaron al carrito
            // Pero podrías hacer una actualización final aquí si es necesario
            
            await new Promise(resolve => setTimeout(resolve, 3000));
            setCompraExitosa(true);

            setTimeout(() => {
                setCarrito([]);
                setCarritoAbierto(false);
                setCompraExitosa(false);
                setAnimacionCompra(false);
                
                // Opcional: Mostrar mensaje de éxito
                alert('¡Compra realizada con éxito! Los stocks han sido actualizados.');
                
            }, 4000);
            
        } catch (error) {
            alert('Error al procesar la compra');
            // Si hay error, revertir los cambios en el stock
            // Esto es opcional pero recomendado
        } finally {
            setProcesandoCompra(false);
        }
    };

    // Función para actualizar cantidad en el carrito y ajustar stock
    const actualizarCantidad = (id, nuevaCantidad, talla) => {
        if (nuevaCantidad <= 0) {
            quitarDelCarrito(id);
            return;
        }
        
        setCarrito(prev => {
            const itemActual = prev.find(item => item.id === id);
            const diferencia = nuevaCantidad - itemActual.cantidad;
            
            // Actualizar stock según la diferencia
            if (diferencia !== 0) {
                actualizarStock(id, talla, -diferencia); // Negativo porque estamos aumentando cantidad
            }
            
            return prev.map(item =>
                item.id === id ? { ...item, cantidad: nuevaCantidad } : item
            );
        });
    };

    // Función para quitar del carrito y restaurar stock
    const quitarDelCarrito = (id) => {
        setCarrito(prev => {
            const itemAEliminar = prev.find(item => item.id === id);
            if (itemAEliminar) {
                // Restaurar el stock cuando se elimina del carrito
                actualizarStock(id, itemAEliminar.talla, -itemAEliminar.cantidad);
            }
            return prev.filter(item => item.id !== id);
        });
    };

    const toggleMenu = () => {
        setMenuAbierto(!menuAbierto);
    };

    const toggleCarrito = () => {
        setCarritoAbierto(!carritoAbierto);
    };

    const cerrarMenu = () => {
        setMenuAbierto(false);
    };

    const cerrarCarrito = () => {
        setCarritoAbierto(false);
        setCompraExitosa(false);
    };

    const seleccionarCategoria = (categoriaId) => {
        setCategoriaActiva(categoriaId);
        cerrarMenu();
    };

    const calcularTotal = () => {
        return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
    };

    const vaciarCarrito = () => {
        // Restaurar todo el stock cuando se vacía el carrito
        carrito.forEach(item => {
            actualizarStock(item.id, item.talla, -item.cantidad);
        });
        setCarrito([]);
    };

    const obtenerProductosPorCategoria = () => {
        if (categoriaActiva === 'todos') {
            return productos;
        }
        return productos.filter(producto => producto.categoria === categoriaActiva);
    };

    const productosMostrados = obtenerProductosPorCategoria();

    return (
        <div className="pagina-container">
            <nav className="encabezado-pagina">
                <div id="menu" className={`container-menu ${menuAbierto ? "desplegar" : ""}`}>
                    <div className="categorias">
                        <button className="cerrar-btn" onClick={cerrarMenu}>
                            <FaTimes />
                        </button>
                        <h3 className="titulo-categorias">Categorías</h3>
                        {categorias.map(cat => (
                            <button 
                                key={cat.id}
                                className={`btn-categoria ${categoriaActiva === cat.id ? 'activa' : ''}`}
                                onClick={() => seleccionarCategoria(cat.id)}
                            >
                                <span className="icono-categoria">{cat.icono}</span>
                                {cat.nombre}
                            </button>
                        ))}
                    </div>
                </div>
                
                <span className="abrir" id="abrir" onClick={toggleMenu}>
                    <CgMenu />
                </span>
                
                <div className="img-centro">
                    <img className='logo-pagina' src={logop} alt="Logo de la tienda" />
                </div> 
                
                <div className="controles-derecha">
                    <span className="carrito-icono" onClick={toggleCarrito}>
                        <FaCartPlus />
                        {carrito.length > 0 && (
                            <span className="contador-carrito">{carrito.length}</span>
                        )}
                    </span>
                    
                    <div className="usuario-contenedor">
                        <button 
                            className="usuario-icono"
                            onClick={() => setMenuUsuarioAbierto(!menuUsuarioAbierto)}
                        >
                            <FaUser />
                        </button>
                        
                        {menuUsuarioAbierto && (
                            <div className="menu-usuario">
                                {usuarioLogueado ? (
                                    <>
                                        <div className="info-usuario">
                                            <strong>{usuarioLogueado.nombre}</strong>
                                            <span>{usuarioLogueado.email}</span>
                                        </div>
                                        <div className="separador"></div>
                                        <button 
                                            className="btn-cerrar-sesion"
                                            onClick={cerrarSesion}
                                        >
                                            <FaRightFromBracket />
                                            Cerrar Sesión
                                        </button>
                                    </>
                                ) : (
                                    <button 
                                        className="btn-login"
                                        onClick={iniciarSesion}
                                    >
                                        <IoExitOutline />
                                        Iniciar Sesión
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            <main className="main-content">
                <div className="encabezado-categoria">
                    <h2>
                        {categoriaActiva === 'todos' 
                            ? 'Todos los Productos' 
                            : categorias.find(cat => cat.id === categoriaActiva)?.nombre
                        }
                        <span className="contador-productos">
                            ({productosMostrados.length} productos)
                        </span>
                    </h2>
                </div>

                <div className="filtros-rapidos">
                    {categorias.map(cat => (
                        <button
                            key={cat.id}
                            className={`filtro-btn ${categoriaActiva === cat.id ? 'activo' : ''}`}
                            onClick={() => setCategoriaActiva(cat.id)}
                        >
                            <span className="icono-filtro">{cat.icono}</span>
                            {cat.nombre}
                        </button>
                    ))}
                </div>

                <div className="grid-productos">
                    {productosMostrados.length > 0 ? (
                        productosMostrados.map(producto => (
                            <div key={producto.id} className="tarjeta-producto">
                                <div className="producto-imagen">
                                    <img 
                                        src={producto.imagen} 
                                        alt={producto.nombre}
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/400x400?text=Imagen+No+Disponible';
                                        }}
                                    />
                                    <div className="badge-categoria">
                                        {categorias.find(cat => cat.id === producto.categoria)?.nombre}
                                    </div>
                                    <div className="badge-stock">
                                        {calcularStockTotal(producto)} disponibles
                                    </div>
                                </div>
                                <div className="producto-info">
                                    <h3 className="producto-nombre">{producto.nombre}</h3>
                                    <p className="producto-precio">${producto.precio}</p>
                                    
                                    <div className="stock-info">
                                        <span className="stock-total">
                                            Stock total: <strong>{calcularStockTotal(producto)} unidades</strong>
                                        </span>
                                    </div>
                                    
                                    <div className="tallas-disponibles">
                                        <span>Tallas disponibles:</span>
                                        <div className="tallas-container">
                                            {producto.tallas.map((tallaInfo) => (
                                                <button
                                                    key={tallaInfo.talla}
                                                    className={`talla-option ${
                                                        obtenerTallaSeleccionada(producto.id) === tallaInfo.talla ? 'seleccionada' : ''
                                                    } ${tallaInfo.stock <= 0 ? 'agotada' : ''}`}
                                                    onClick={() => seleccionarTalla(producto.id, tallaInfo.talla)}
                                                    disabled={tallaInfo.stock <= 0}
                                                    title={`Talla ${tallaInfo.talla} - Stock: ${tallaInfo.stock}`}
                                                >
                                                    {tallaInfo.talla}
                                                    <span className="stock-talla">
                                                        ({tallaInfo.stock})
                                                    </span>
                                                    {tallaInfo.stock <= 0 && <span className="stock-badge">✗</span>}
                                                </button>
                                            ))}
                                        </div>
                                        {obtenerTallaSeleccionada(producto.id) && (
                                            <div className="talla-seleccionada-info">
                                                Talla seleccionada: <strong>{obtenerTallaSeleccionada(producto.id)}</strong>
                                                <span className="stock-seleccionado">
                                                    (Stock: {obtenerStockTalla(producto, obtenerTallaSeleccionada(producto.id))})
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <button 
                                        className="btn-agregar-carrito"
                                        onClick={() => agregarAlCarrito(producto)}
                                        disabled={calcularStockTotal(producto) === 0}
                                    >
                                        <FaCartPlus className="icono-carrito-btn" />
                                        {calcularStockTotal(producto) === 0 ? 'Agotado' : 'Agregar al Carrito'}
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-productos">
                            <h3>No hay productos en esta categoría</h3>
                            <p>Intenta seleccionar otra categoría</p>
                        </div>
                    )}
                </div>

                {carritoAbierto && (
                    <div className="overlay" onClick={cerrarCarrito}></div>
                )}

                <div className={`carrito-lateral ${carritoAbierto ? 'activo' : ''}`}>
                    <div className="encabezado-carrito">
                        <h3>Tu Carrito de Compras</h3>
                        <button 
                            className="btn-cerrar-carrito"
                            onClick={cerrarCarrito}
                        >
                            <FaTimes />
                        </button>
                    </div>
                    
                    <div className="items-carrito">
                        {carrito.length > 0 ? (
                            <>
                                {compraExitosa && (
                                    <div className="compra-exitosa-overlay">
                                        <div className="confeti-animation">
                                            {[...Array(50)].map((_, i) => (
                                                <div key={i} className="confeti-piece"></div>
                                            ))}
                                        </div>
                                        <div className="mensaje-exito">
                                            <div className="icono-check">✓</div>
                                            <h4>¡Compra Exitosa!</h4>
                                            <p>Tu pedido está siendo procesado</p>
                                        </div>
                                    </div>
                                )}
                                
                                {carrito.map((item, index) => (
                                    <div 
                                        key={`${item.id}-${item.talla}`} 
                                        className={`item-carrito ${animacionCompra ? 'desapareciendo' : ''}`}
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <img src={item.imagen} alt={item.nombre} className="imagen-item-carrito" />
                                        <div className="info-item">
                                            <h4>{item.nombre}</h4>
                                            <p className="precio-item">${item.precio} c/u</p>
                                            <p className="talla-item">Talla: {item.talla}</p>
                                            <div className="controles-item">
                                                <button onClick={() => actualizarCantidad(item.id, item.cantidad - 1, item.talla)}>
                                                    -
                                                </button>
                                                <span className="cantidad-item">{item.cantidad}</span>
                                                <button onClick={() => actualizarCantidad(item.id, item.cantidad + 1, item.talla)}>
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                        <button 
                                            className="btn-eliminar"
                                            onClick={() => quitarDelCarrito(item.id)}
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </>
                        ) : (
                            <div className="carrito-vacio">
                                <FaCartPlus className="icono-carrito-vacio" />
                                <p>Tu carrito está vacío</p>
                                <small>Agrega algunos productos desde la tienda</small>
                            </div>
                        )}
                    </div>
                    
                    {carrito.length > 0 && (
                        <div className="total-carrito">
                            <div className="subtotal">
                                <span>Total:</span>
                                <span>${calcularTotal().toFixed(2)}</span>
                            </div>
                            <div className="acciones-carrito">
                                <button 
                                    className="btn-vaciar" 
                                    onClick={vaciarCarrito}
                                    disabled={procesandoCompra}
                                >
                                    Vaciar Carrito
                                </button>
                                <button 
                                    className={`btn-comprar ${procesandoCompra ? 'procesando' : ''}`}
                                    onClick={procesarCompra}
                                    disabled={procesandoCompra}
                                >
                                    {procesandoCompra ? (
                                        <>
                                            <span className="spinner"></span>
                                            Procesando...
                                        </>
                                    ) : (
                                        'Finalizar Compra'
                                    )}
                                </button>
                            </div>
                            
                            {procesandoCompra && (
                                <div className="progreso-compra">
                                    <div className="barra-progreso">
                                        <div className="progreso"></div>
                                    </div>
                                    <div className="etapas-progreso">
                                        <span className="etapa activa">Procesando pago</span>
                                        <span className="etapa">Confirmando pedido</span>
                                        <span className="etapa">¡Listo!</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default Pagina;