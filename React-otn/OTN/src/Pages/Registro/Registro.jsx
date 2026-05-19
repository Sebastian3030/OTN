import React from 'react'
import './Registro.css';
import { Link, Outlet } from 'react-router-dom';

const Registro = () => {
  return (
    <div className='registro'>
        <div className="navbar">
        </div>

        <div className="registro-container">
        <div className="formulario">

        <form>
            <label>Nombre:</label>
            <input type="text" required/>

            <label>Correo electrónico:</label>
            <input type="email" required/>

            <label>Crear contraseña:</label>
            <input type="password" required/>

            <label>Confirmar contraseña:</label>
            <input type="password" required/>


            <Link to="/inicio"> {/*Hija*/}
          <button type='submit'>Iniciar sesión</button>
        </Link>

        <div className="social-icons">
            <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" width="30"/>
            <img src="https://cdn-icons-png.flaticon.com/512/281/281764.png" alt="Google" width="30"/>
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" width="30"/>
        </div>
        </form>
        </div>
    

        <div className="carousel">
          <button className="prev">❮</button>
            <img src="https://jyrox.com/wp-content/uploads/2018/07/La-mejor-c%C3%A1mara-del-mundo-canon-1.jpg" alt="Imagen carrusel"/>
          <button className="next">❯</button>
        </div>
      </div>
    <Outlet />
    </div>
  )
}

export default Registro
