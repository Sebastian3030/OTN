import React from 'react';
import './InicioEmprendedor.css'

const InicioEmprendedor = () => {
  return (
    <body>
        <section class="buscador-sec">
            <input type="text" class="buscador" placeholder="Buscar..."/>
            <button class="btn-lupa">🔍</button>
        </section>


        <section class="banner">
            <img src="./Captura de pantalla 2025-07-08 144211.png" class="banner-img"/>
            <div class="estrella">
                ⭐
                <p>30%<br/>Descuento</p>
            </div>
        </section>



        <section class="categorias">

            <div class="cat-item">
                <img src="./Captura de pantalla 2025-07-08 145245.png"/>
            </div>

            <div class="cat-item">
                <img src="./Captura de pantalla 2025-07-08 160246.png"/>
            </div>

            <div class="cat-item">
                <img src="./Captura de pantalla 2025-11-10 120704.png"/>
            </div>

            <div class="cat-item">
                <img src="./Captura de pantalla 2025-11-10 120731.png"/>

            </div>

        </section>

    </body>
  )
}

export default InicioEmprendedor
