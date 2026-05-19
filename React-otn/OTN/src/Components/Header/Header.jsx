//Es global
import React from 'react'
import './Header.css' //Se importan estilos
import { Link } from 'react-router-dom'
import imagenOTN from '../../assets/OTN.png'

const Header = () => {
  return (
        <header>
        <div> 
            <img src={imagenOTN} className="logo" alt="Logo"/></div>
        
        <div className="rigth-section">
            <nav className="nav">
                <ul>
                    <Link to= "/">Inicio</Link>  {/*Link para navegable*/}
                    <Link to= "/turnos">Pendientes</Link>   {/*Link para navegable*/}
                    <Link to = "/inicio">Marketplace</Link>   {/*Link para navegable*/}
                </ul>
            </nav>
        </div>
        
        
        <div className="avatar-container">
            <input type="checkbox" id="avatar-toggle"/>
            <label for="avatar-toggle">
                <img src="https://www.shutterstock.com/image-vector/vector-flat-illustration-black-colors-600nw-2279039057.jpg" className="avatar" alt="Avatar"/>
            </label>
            

            <Link to = "/editcliente">
                <button className='user-name'>Nombre </button>   {/*Link para navegable*/}
            </Link>

            <div className="dropdown-menu">
                    <Link to = "/editcliente">
                        <button className='user-name'>Nombre ✏️</button>   {/*Link para navegable*/}
                    </Link>

                
                <div className='menu-btn'>
                    <Link to ="/vincular">Vincular Negocio.   {/*Link para navegable*/}
                    </Link>

                </div>

                <a href="#" className="menu-btn">Favoritos</a>   {/*Link para navegable*/}

                <div className='menu-btn'>
                    <Link to = "/citas">Agendar Cita.</Link>   {/*Link para navegable*/}
                </div>

                <div className='menu-btn'>
                    <Link to = "/">Cerrar Sesion.</Link>  {/*Link para navegable*/}
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header

