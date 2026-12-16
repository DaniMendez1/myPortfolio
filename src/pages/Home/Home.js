import "./Home.css";//importamos los estilos del Home.css
import { cleanPage } from "../../utils/cleanPage";//importamos la utilidad cleanPage para limpiar el contenido anterior

//creamos y exportamos la funcion Home para pintar la pagina principal de bienvenida
export const Home = () => {
  const main = document.querySelector("main");//seleccionamos la etiqueta main del HTML
  cleanPage(main);//limpiamos lo que hubiera antes dentro de main
  main.innerHTML = `
    <section class="home">
    
    <h1>Port<span class="subtitle1">folio</span></h1>
    <p class="pnombre">Dani Mendez<br>Desarrollador junior</p>
    <a href="mailto:danimendez2882@gmail.com">Escríbeme</a>
    </section>`;//pintamos dentro de main toda la seccion de presentacion y el enlace directo al correo
};