import React from 'react';
import './Citas.css' //importa estilos
import { Link, Outlet } from 'react-router-dom';  //impor anidada

const Citas = () => {
  return (
    <div className='citas'>

     <div class="search-section">
        <input type="text" class="search-box"/>
        <span class="search-icon">&#128269;</span>
    </div>

    <section class="content">

        <aside class="side-menu">
            <div className='side-btn'> 
                <Link to= "/turnos">
                    <button className='side-btn'>Turnos</button>
                </Link>
            </div>

                <div className='menu-btn'> {/*Hija*/}
                    <Link to = "/citas">
                    <button>Agendar Cita.</button>
                    </Link>
                </div>

             <div className='side-btn'> {/*Hija */}
                <Link to= "/chat">
                    <button className='side-btn'>Chats</button>
                </Link>
            </div>
        </aside>

        <div class="appointments">

            <div class="card">
                Tienes cita en (negocio) el día dd/mm/aa a las 00:00 horas
            </div>

            <div class="card">
                Tienes cita en (negocio) el día dd/mm/aa a las 00:00 horas
            </div>

            <div class="card">
                Tienes cita en (negocio) el día dd/mm/aa a las 00:00 horas
            </div>

            <button class="cancel-btn">Cancelar cita</button>
        </div>

    </section>

     <Outlet />

    </div>
  )
}

export default Citas
