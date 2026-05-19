import React from 'react'
import './Login.css';
import { Link, Outlet } from 'react-router-dom';


const Login = () => {
  return (
    <div className='login'>
        <div className='login-container'>
            <div className='logo-circle'>OTN</div>
            <form className="login-form">
                <label htmlFor="email">Correo Electrónico</label>
                <input type="email" id="email" placeholder='Ejemplo@correo.com' />

                <label htmlFor="password">Contraseña</label>
                <input type="password" id="password" placeholder='••••••••'/>

                <div className="social-icons">
                    <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" width="30"/>
                    <img src="https://cdn-icons-png.flaticon.com/512/281/281764.png" alt="Google" width="30"/>
                    <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" width="30"/>
                </div>

                <div className="login-buttons"> {/*Hija*/}
                    <Link to="/inicio">
                        <button type='submit'>Iniciar sesión</button>
                    </Link>
                    <Link to="/registro"> {/*Hija*/}
                        <button className='btn-crear-cuenta'>Crear Cuenta</button>
                    </Link>
                    
            </div>
            </form>
        </div>
        <Outlet />
    </div>
  )
}

export default Login
