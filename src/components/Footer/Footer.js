import "./Footer.css";//importamos los estilos
import { Button } from "../Button/Button"; //importamos la funcion button que hemos creado en la carpeta button

//creamos y exportamos la funcion footer para pintarla luego en el main
export const Footer = () => `

<h2></h2>
<div>

<a href="https://github.com/DaniMendez1" target="_blank">
  ${Button("/github.png", "GitHub")}
</a>
<a href="https://www.linkedin.com/in/daniel-mendez-perez" target="_blank">
  ${Button("/linkedin.png", "LinkedIn")}
</a>

</div>
`;
//usamos la funcion button y la reutilizamos con la ruta del icono y el texto a mostrar en el boton. 
// Cada llamada genera un boton distinto 