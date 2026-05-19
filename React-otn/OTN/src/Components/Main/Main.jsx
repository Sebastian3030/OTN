
import "./Main.css"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom"; 



const Main = () => {
  const navegar = useNavigate ();

    const irLogin = () => {
    navegar('/login'); 
  };
  return (
    <main>
      <section className="left">
        <p>
          OTN es una plataforma digital híbrida que tiene como objetivo ayudar a otras empresas,
          negocios o emprendimientos con su crecimiento.
        </p>

        <p>
          OTN espera poder darle gusto tanto a usuarios particulares como a emprendedores
          de poder disfrutar diferentes tipos de usos, los cuales te darán comodidad,
          eficiencia, seguridad, confianza y economía.
        </p>

        <p>
          Además, esta plataforma te dará muchas oportunidades de uso para que puedas
          tener una experiencia maravillosa con nosotros, no solo para nuestros clientes,
          sino también para nuestros emprendedores.
        </p>

        <button onClick={irLogin}>Iniciar sesion</button>
      </section>
    </main>
  );
};

export default Main;


