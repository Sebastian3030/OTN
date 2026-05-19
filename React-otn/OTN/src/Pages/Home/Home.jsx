import React from 'react'
import './Home.css'

const Home = () => {
  return (
    <body>
    <header>
        <div className='logo.circle'>OTN</div>
        <nav>
            <ul>
                <li> <a href="#">Inicio</a></li>
                <li> <a href="#">Marketplace</a></li>
                <li> <a href="#">Pendientes</a></li>
            </ul>
        </nav>
    </header>

        <main>
        <section className='left'>
            <p>
                OTN es una plataforma digital hibrida que tiene como objetivo ayudar a otras empresas,<br />
                negocios o emprendimientos con su crecimiento.
            </p>
            <p>
                OTN espera poder darle gusto tanto a usuarios particulares como a emprendedores <br />
                de poder disfrutar diferentes tipos de usos, los cuales te darán comodidad, <br />
                eficiencia, seguridad, confianza y economía. <br />
            </p>
            <p>
                Además, esta plataforma te dará muchas oportunidades de uso para que puedas <br />
                tener una experiencia maravillosa con nosotros, no solo para nuestros clientes, <br />
                sino también para nuestros emprendedores.
        </p>
                <Link to= "/login">Login</Link> //Me manda a iniciar sesio
        </section>
    </main>
    </body>
  )
}

export default Home
