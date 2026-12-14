import "./Home.css";//importamos los estilos del Home.css
import { cleanPage } from "../../utils/cleanPage";//importamos la utilidad cleanPage para limpiar el contenido anterior

//creamos y exportamos la funcion Home para pintar la pagina principal de bienvenida
export const Home = () => {
  const main = document.querySelector("main");//seleccionamos la etiqueta main del HTML
  cleanPage(main);//limpiamos lo que hubiera antes dentro de main
  main.innerHTML = `
    <section class="home">
    <p>Hey, I'm</p>
    <h1>Dani Mendez</h1>
    <p>I'm a software engineer based in Toronto, 
    Canada and also a communication and journalism student. 
    I enjoy creating things that live on the internet, 
    whether that be websites, applications, or anything in between. 
    I have been freelancing for a year now while studying at the university and 
    I've manage to gain a decent amount of experience and valuable knowledge 
    from all different kinds of fields throughout my projects/work.</p>
    <a href="mailto:peterparker@gmail.com">Say hi →</a>
    </section>`;//pintamos dentro de main toda la seccion de presentacion y el enlace directo al correo
};