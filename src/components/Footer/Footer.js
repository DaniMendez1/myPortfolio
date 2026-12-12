import "./Footer.css";//importamos los estilos
import { Button } from "../Button/Button"; //importamos la funcion button que hemos creado en la carpeta button

//creamos y exportamos la funcion footer para pintarla luego en el main
export const Footer = () => `

<h2>Contact</h2>
<div>
${Button("/twitter.png", "Twitter")}
${Button("/github.png", "GitHub")}
${Button("/linkedin.png", "LinkedIn")}
${Button("/telegram.png", "Telegram")}
</div>
`;
//usamos la funcion button y la reutilizamos con la ruta del icono y el texto a mostrar en el boton. 
// Cada llamada genera un boton distinto