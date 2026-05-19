import { Route, Routes } from "react-router-dom"
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'
import Main from './Components/Main/Main'
import Login from './Pages/Login/Login'
import Registro from './Pages/Registro/Registro'
import Inicio from "./Pages/Inicio/Inicio"
import InicioEmprendedor from "./Pages/InicioEmprendedor/InicioEmprendedor"
import Vincular from "./Pages/Vincular/Vincular" 
import EditCliente from "./Pages/EditCliente/EditCliente"
import Citas from "./Pages/Citas/Citas"
import Chat from "./Pages/Chat/Chat"
import Turnos from "./Pages/Turnos/Turnos"
import InfoProduct from "./Pages/InfoProduct/InfoProduct"

const App = () => {
  return (
    <>
      <Header/>

      <Routes>
        {/*Ruta Padre*/}
        <Route path="/" element={<Main/>}/>
        {/*Rutas hiajs o anidadas*/}
        <Route path="/registro" element={<Registro/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/inicio" element = {<Inicio/>}/>
        <Route path="/vincular" element ={<Vincular/>}/>
        <Route path="/inicioEmprendedor" element = {<InicioEmprendedor/>}/>
        <Route path="/editCliente" element = {<EditCliente/>}/>
        <Route path="/citas" element ={<Citas/>}/>
        <Route path="/chat" element ={<Chat/>}/>
        <Route path="/turnos" element ={<Turnos/>} />
        <Route path="/infoProduct" element ={<InfoProduct/>}/>
      </Routes>

      <Footer/>
    </>
  )
}

export default App