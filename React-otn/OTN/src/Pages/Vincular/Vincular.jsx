import React from 'react';
import './Vincular.css'
import { Link, Outlet } from 'react-router-dom';

const Vincular = () => {
  return (
    <div className='vincular'>

        <main>
        <div class="form-container">

            <div class="form-left">
            <label for="nombre">Nombre del negocio:</label>
            <input type="text" id="nombre" name="nombre"/>

            <label for="tipo">Tipo de negocio:</label>
            <input type="text" id="tipo" name="tipo"/>

            <label for="contacto">Contacto:</label>
            <input type="text" id="contacto" name="contacto"/>

            <label for="descripcion">Descripción de tu negocio:</label>
            <textarea id="descripcion" name="descripcion"></textarea>
        </div>

            <div class="form-right">
            <h3>Agregar fotos:</h3>

            <div class="photo-boxes">
                <div class="photo-box">+</div>
                <div class="photo-box">+</div>
                <div class="photo-box">+</div>
            </div>

            <div>
                <Link to= "/"> {/*Hija*/}
                    <button className='btn-vincular'>Vincular</button>
                </Link>
            </div>            </div>

        </div>
        </main>

        </div >
  )
}

export default Vincular
