import React from 'react';
import './Turnos.css'
import { Link, Outlet } from 'react-router-dom';

const Turnos = () => {
  return (
    <div className='turnos'>    
        <div class="search-area">
          <input type="text"/>
            <span class="icon">&#128269;</span>
        </div>

    <section class="main-layout">

        <div class="left-panel">

            <div className='side-btn'>
                <Link to= "/turnos"> {/*Hija*/}
                    <button className='side-btn'>Turnos</button>
                </Link>
            </div>

            <div>
                <Link to = "/citas"> {/*Hija*/}
                    <button className='menu-btn'>Agendar Cita.</button>
                </Link>
            </div>

            <div className='side-btn'> {/*Hija*/}
                <Link to= "/chat">
                    <button className='side-btn'>Chats</button>
                </Link>
            </div>
            
        </div>

        <div class="right-panel">

            <div class="title">Tu turno</div>

            <div class="turno-actual">07</div>

            <div class="turnos-grid">
                <div class="box">01</div>
                <div class="box">02</div>
                <div class="box">03</div>
                <div class="box green">04</div>

                <div class="box">05</div>
                <div class="box">06</div>
                <div class="box purple">07</div>
                <div class="box">08</div>
            </div>

            <div class="btn-row">
                <button class="boton az">separar</button>
                <button class="boton az">cancelar</button>
            </div>

        </div>

    </section>
     <Outlet />
</div>
  )
}

export default Turnos
