import "./About.css";//importamos los estilos
import { cleanPage } from "../../utils/cleanPage";//importamos la utilidad cleanPage para limpiar el contenido anterior

//creamos y exportamos la funcion About para pintar la pagina
export const About = () => {
  const main = document.querySelector("main");//seleccionamos la etiqueta main del HTML
  cleanPage(main);//limpiamos lo que hubiera antes dentro de main
  main.innerHTML = `
    <section class="About">
      <div class="about-top">
        <div>
          <h1 class="title1">Haciendo cosas para internet.</h1>
          <p class="subtitle">Aprendo desarrollo web haciendo cosas (y deshaciendo otras). Este es mi primer portfolio: un sitio para compartir lo que voy construyendo</p>
        </div>
        <img class="avatar" src="./avatar.webp" alt="Avatar">
      </div>
      <div class="about-bottom">
        <div class="stack">
          <p class="stack-title">~/stack</p>
        <ul>
          <li><span><span class="num">01</span> frontend</span> Js · CSS · Html</li>
          <li><span><span class="num">02</span> library</span> React</li>
          <li><span><span class="num">03</span> backend</span> Java · SQL</li>
        </ul>
          <p class="ps">//aprendiendo una cosa a la vez</p>
        </div>
        <div class="now">
          <p class="prf">//ahora</p>
          <h2>Aprendiendo haciendo.</h2>
          <p class="prf2">Creando mi primer portfolio, poco a poco</p>
          <p class="prf">> en proceso</p>
        </div>
      </div>
    </section>`;//pintamos dentro de main toda la seccion
};
