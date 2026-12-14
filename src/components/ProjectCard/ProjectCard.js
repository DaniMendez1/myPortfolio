import "./ProjectCard.css";//importamos los estilos del ProjectCard.css

/*creamos y exportamos la funcion ProjectCard para pintar cada tarjeta de proyecto. project es el objeto con todos los datos (imagen, titulo, enlaces, descripcion y tecnologias)*/
export const ProjectCard = (project) => `
<div class="project-card">
<img src=${project.image} alt=${project.title}/>
<div class="header">
<h2>${project.title}</h2>
<div>
<a href=${project.github}>
<img src="/github.png" alt="GitHub Icon" />
</a>
<a href=${project.link}>
<img src="/enlace.png" alt="Link icon" />
</a>
</div>
</div>

<div class="detail">
<p>${project.description}</p>
<p class="tech">${project.tech.join(" - ")}</p>
</div>
</div>
`;//accedemos a cada propiedad de project para rellenar el HTML y usamos .join(" - ") para unir el array de tecnologias separado por guiones