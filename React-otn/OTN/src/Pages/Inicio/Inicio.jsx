import React from 'react';
import './Inicio.css'
import { Link, Outlet } from 'react-router-dom';

const Inicio = () => {
  return (
    <div className='inicio'>
        <section className="buscador-sec">
            <input type="text" className="buscador" placeholder="Buscar..."/>
            <button className="btn-lupa">🔍</button>
        </section>


        <section className="banner">
            <img src="https://compao.com/wp-content/uploads/2023/06/Peak-Smartphone-Design-What-We-Cannot-Expect-from-the-iPhone-15-and-the-Galaxy-S24-1024x576.jpg" className="banner-img"/>
            <div className="estrella">
                ⭐
                <p>30%<br/>Descuento</p>
            </div>
        </section>



        <section className="categorias">

            <div className="cat-item">
                <img src="https://peluqueriacruz.com/wp-content/uploads/2024/02/joven-peluqueria-corte-pelo.jpg"/>
            </div>

            <div className="cat-item"> {/*Hija*/}
                <button className='cat-item'>
                <Link to= "/infoProduct"><img src="https://jyrox.com/wp-content/uploads/2018/07/La-mejor-c%C3%A1mara-del-mundo-canon-1.jpg" alt="" /></Link>
                </button>

            </div>

            <div className="cat-item">
                <img src="https://electroomega.com.do/wp-content/uploads/2024/02/electrodomesticos-combinando-funcionalidad-y-diseno-moderno.png"/>
            </div>

            <div className="cat-item">
                <img src="https://i.pinimg.com/originals/a1/ac/49/a1ac49f94b20641eea081722320dd725.jpg"/>

            </div>

        </section>
         <Outlet />
    </div>
  )
}

export default Inicio
