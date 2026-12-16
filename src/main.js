import "./style.css";//importamos los estilos globales de la aplicacion
import { Navbar, changeTheme } from "./components/Navbar/Navbar";//importamos el componente Navbar y la funcion changeTheme
import { linkPage } from "./utils/linkPage";//importamos la utilidad linkPage para navegar entre paginas sin recargar
import { Footer } from "./components/Footer/Footer";//importamos el componente Footer
import { Home } from "./pages/Home/Home";//importamos la pagina Home
import { Projects } from "./pages/Projects/Projects";//importamos la pagina Projects
import { About } from "./pages/About/About";
import { Divider } from "./components/Divider/Divider";//importamos el componente Divider

const header = document.querySelector("header");//seleccionamos la etiqueta header del HTML
header.innerHTML = Navbar();//pintamos la barra de navegacion dentro del header
const footer = document.querySelector("footer");//seleccionamos la etiqueta footer del HTML
footer.innerHTML = Footer();//pintamos el pie de pagina dentro del footer

linkPage("#homelink", Home);//conectamos el enlace Home para que cargue la pagina Home al hacer clic
linkPage("#projectslink", Projects);//conectamos el enlace Projects para que cargue la pagina Projects al hacer clic
linkPage("#aboutlink", About);//conectamos el enlace About para que cargue la pagina About al hacer clic

Home();//cargamos la pagina Home por defecto nada mas entrar a la web

changeTheme();//activamos la funcionalidad del boton para cambiar entre modo claro y oscuro

//footer.insertAdjacentHTML("beforebegin", Divider());//insertamos la linea separadora (Divider) justo antes de que empiece el footer