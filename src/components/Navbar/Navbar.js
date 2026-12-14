import "./Navbar.css";//importamos los estilos del Navbar.css

//creamos y exportamos la funcion changeTheme para activar el cambio de tema claro/oscuro
export const changeTheme = () => {
  const themeBtn = document.querySelector("#themeBtn");//seleccionamos el themeBtn (boton de tema)
  themeBtn.addEventListener("click", () => {//agregamos un eventListener para que reaccione al click
    document.body.classList.toggle("light");//pone o quita la clase "light" en el body para cambiar los colores
    changeText();//llama a la funcion de abajo para cambiar el icono del boton
  });
};

//creamos y exportamos la funcion changeText para alternar el icono entre sol y luna
export const changeText = () => {
  const themeBtn = document.querySelector("#themeBtn");//volvemos a seleccionar el boton de tema
  if (themeBtn.innerText === "☀") {//si el boton tiene el sol, lo cambia a luna
    themeBtn.innerText = "☾";
  } else {//si no tiene el sol (tiene la luna), lo vuelve a poner en sol
    themeBtn.innerText = "☀";
  }
};

//creamos y exportamos la funcion Navbar para pintar la barra de navegacion en el header
export const Navbar = () => `
<nav>
<h2>Daniel Mendez</h2>
<ul>
    <li>
        <a href="#" id="homelink">Home</a>
    </li>
    <li>
        <a href="#" id="projectslink">Projects</a>
    </li>
    <li>
        <a href="#" id="aboutlink">About</a>
    </li>
    <li>
        <button id="themeBtn">☀</button>
    </li>
</ul>
</nav>
`;//los id (homelink, projectslink, themeBtn) nos sirven luego para darles funcionalidad desde JS