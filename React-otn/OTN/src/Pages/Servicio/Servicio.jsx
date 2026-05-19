import React from 'react';
import './Servicio.css'

const Servicio = () => {
  return (
        <body>
            <div class="search-container">
                <input type="text" placeholder=""/>
                <span class="search-icon">🔍</span>
                <span class="cart-icon">🛒</span>
            </div>

            <div class="categories-title">Categorías</div>

            <section class="grid">

                <div class="card">
                    <img src="./Camara.png" alt="camara"/>
                    <span class="heart">❤️</span>
                    <p>Cámara.</p>
                </div>

                <div class="card">
                    <img src="./Celular.jpg" alt="celular"/>
                    <span class="heart">❤️</span>
                    <p>Celular</p>
                </div>

                <div class="card">
                    <img src="./Computador.jpg" alt="computador"/>
                    <span class="heart">❤️</span>
                    <p>Computador</p>
                </div>

                <div class="card">
                    <img src="./Cosmeticos.png" alt="cosmeticos"/>
                    <span class="heart">❤️</span>
                    <p>Cosmeticos</p>
                </div>

                <div class="card">
                    <img src="./Spa.jpg" alt="spa"/>
                    <span class="heart">❤️</span>
                    <p>Spa</p>
                </div>

                <div class="card">
                    <img src="./Ropa.jpg" alt="vestido"/>
                    <span class="heart">❤️</span>
                    <p>Vestido</p>
                </div>

                <div class="card">
                    <img src="./Restaurante.png" alt="restaurante"/>
                    <span class="heart">❤️</span>
                    <p>Restaurante.</p>
                </div>

                <div class="card">
                    <img src="./Taller.png" alt="taller"/>
                    <span class="heart">❤️</span>
                    <p>Taller</p>
                </div>

                <div class="card">
                    <img src="./Salon de belleza.png" alt="peinados"/>
                    <span class="heart">❤️</span>
                    <p>Salon de belleza</p>
                </div>

                <div class="card">
                    <img src="./Peluqueria.png" alt="peluqueria"/>
                    <span class="heart">❤️</span>
                    <p>Peluqueria</p>
                </div>

            </section>
        </body>
  )
}

export default Servicio
