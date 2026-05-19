import React from 'react';
import './InfoProduct.css'

const InfoProduct = () => {
  return (
    <div className='infpro'>
    <main>
        
        <section className="producto">
            <div className="imagen-info">
                <img src="https://jyrox.com/wp-content/uploads/2018/07/La-mejor-c%C3%A1mara-del-mundo-canon-1.jpg" alt="Cámara profesional"/>
                <div className="info">
                    <h2>Camara</h2>
                    <p>Camara Profesional Sony</p>
                    <h3>$3.500.000</h3>
                
                    <ul>
                        <li> <p> El obturador tiene una velocidad máxima de: 1/8000 s.</p></li>
                        <li><p>Pantalla de 3 "</p></li>
                        <li><p>Al tener enfoque manual esta cámara captura más detalles en las fotografías.</p></li>
                    </ul>
                </div>
            </div>

            <div className="comprar">
                <label htmlFor="cantidad">Cantidad: </label>
                <select id="cantidad">
                    <option>1 Unidad</option>
                    <option>2 Unidades</option>
                    <option>3 Unidades</option>
                    <option>4 Unidades</option>
                </select>
                <div className="vendedor">
                    <img src="./perfil.png" alt="vendedor" className="perfil-vendedor"/>
                    <p>Vendedor</p>
                    <span className="disponible">● Disponible</span>
                </div>
                <button className="btn-comprar">Comprar</button>
            </div>
        </section>
    </main>
    </div>
  )
}

export default InfoProduct
