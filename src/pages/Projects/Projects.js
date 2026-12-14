import "./Projects.css";//importamos los estilos del Projects.css
import { cleanPage } from "../../utils/cleanPage";//importamos cleanPage para limpiar main antes de pintar los proyectos
import { projects } from "../../data/projects";//importamos el array de objetos con los datos de todos los proyectos
import { ProjectCard } from "../../components/ProjectCard/ProjectCard";//importamos el componente ProjectCard para crear cada tarjeta
import { Divider } from "../../components/Divider/Divider";//importamos el componente Divider para la linea separadora

//creamos y exportamos la funcion Projects para pintar la pagina de proyectos
export const Projects = () => {
  const main = document.querySelector("main");//seleccionamos la etiqueta main del HTML
  cleanPage(main);//limpiamos lo que hubiera antes dentro de main
  main.innerHTML = `
    <section class="projects">
    <h2>Featured Projects</h2>
    ${Divider()}
    <div class="projects-container"></div>
    </section>`;//pintamos la estructura base de la seccion con el titulo, el separador y el contenedor vacio para las tarjetas
  const container = document.querySelector(".projects-container");//seleccionamos el contenedor donde iran las tarjetas
  for (const project of projects) {//recorremos cada proyecto del array projects
    const figure = document.createElement("figure");//creamos una etiqueta figure nueva para cada tarjeta
    figure.innerHTML = ProjectCard(project);//rellenamos el figure con el HTML generado por ProjectCard pasandole los datos del proyecto
    container.appendChild(figure);//añadimos la tarjeta ya montada dentro del contenedor en el DOM
  }

};