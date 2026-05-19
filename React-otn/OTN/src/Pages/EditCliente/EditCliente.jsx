import React from 'react';
import './EditCliente.css'

const EditCliente = () => {
  return (
    <div className='editClient'>
    <section class="content">

        <div class="form-box">

            <h2>Editar Perfil</h2>
            <hr />

            <div class="input-group">
                <label>Nombre:</label>
                <div class="input-container">
                    <input type="text"/>
                    
                </div>
            </div>

            <div class="input-group">
                <label>Correo:</label>
                <div class="input-container">
                    <input type="text"/>
                    ✏️
                </div>
            </div>

            <div class="input-group">
                <label>Contraseña:</label>
                <div class="input-container">
                    <input type="password"/>
                    ✏️
                </div>
            </div>

            <div class="input-group">
                <label>Teléfono:</label>
                <div class="input-container">
                    <input type="text"/>
                    ✏️
                </div>
            </div>

        </div>

        <div class="avatar-panel">
            <img src="./perfil.png" class="big-avatar"/>

            <div class="avatar-buttons">
                <img src="img/gallery.png" alt=""/>
                <img src="img/camera.png" alt=""/>
                <img src="img/delete.png" alt=""/>
            </div>

            <button class="save-btn">Aceptar Edición</button>
        </div>

    </section>

</div>
  )
}

export default EditCliente
