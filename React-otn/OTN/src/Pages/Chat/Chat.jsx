import React from 'react';
import './Chat.css' //impor estilos
import { Link, Outlet } from 'react-router-dom';   {/*Link para anidada*/}

const Chat = () => {
  return (
        <div className='chat'>
            <div class="container">
            <div class="search-container">
                <input type="text" placeholder=""/>
                <span class="search-icon">&#128269;</span>
            </div>

        <section class="chat-layout">
            <div class="left-panel">
            <div>
                <Link to= "/turnos">
                    <button className='menu-btn'>Turnos</button> {/*Link para anidada*/}
                </Link>
            </div>

                <div><Link to = "/citas">
                    <button className='menu-btn'>Agendar Cita.</button>  {/*Link para anidada*/}
                </Link>
                </div>

            <div>
                <Link to= "/chat">
                    <button className='menu-btn'>Chats</button>  {/*Link para anidada*/}
                </Link>
            </div>
            </div>


            <div class="chat-box">
                <div class="chat-header">
                    <img src="./perfil.png" class="chat-avatar"/>
                    <span class="chat-name">Nombre</span>
                </div>

                <div class="messages" id="messages"></div>
                <div class="chat-input-area">
                    <input type="text" id="chatInput" placeholder="Escribe un mensaje..."/>
                    <button onclick="sendMessage()">📎</button>
                    <button onclick="sendMessage()">📷</button>
                    <button onclick="sendMessage()">🎤</button>
                </div>

            </div>

        </section>
        </div>
         <Outlet />
    </div>
  )
}

export default Chat
