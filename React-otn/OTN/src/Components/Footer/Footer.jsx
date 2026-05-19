//Este es un componente global
import React from 'react'
import './Footer.css' //Se importan estilos

const Footer = () => {
  return (
    <footer class="footer">
        <div class="links">  
            <a href="#">Términos y condiciones</a>
            <a href="#">Trabaja con nosotros</a>
            <a href="#">Promociones</a>
            <a href="#">Ayuda</a>
        </div>
        
        <div class="store">
            <img src="https://th.bing.com/th/id/R.740290f9116c87003761b797ec0b8978?rik=T4%2f%2fp6dAe%2brA2g&riu=http%3a%2f%2fdata.ibtimes.sg%2fen%2ffull%2f12247%2fgoogle-play-store-8-1-73-apk.png&ehk=FTwPohieskMl4XmAWpapXS1bfZczszda5tYEZUU39JI%3d&risl=&pid=ImgRaw&r=0" alt="Google Play"/>
        </div>
        
        <div class="social">
            <img src="https://cdn-icons-png.flaticon.com/512/145/145802.png" alt="Facebook"/>
            <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" alt="Google"/>
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram"/>
        </div>
    </footer>

  )
}

export default Footer

