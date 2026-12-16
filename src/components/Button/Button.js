import "./Button.css"; //importamos los estilos del button.css

/*creamos y exportamos la funcion Button para poder usarla en otros archivos. icon y text son los parametros que puedes añadir a la funcion cuando la llames*/
export const Button = (icon, text, url= "") => `
<button class="my-btn"> 
<img src=${icon} alt='${text} icon'/>
<h4>${text}</h4>
</button>
`;// el text del h4 pinta el texto del boton y el alt para accesibilidad