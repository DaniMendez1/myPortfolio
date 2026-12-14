/*creamos y exportamos la funcion linkPage para navegar entre paginas. id es el selector del enlace (#homelink, etc.) y page es la funcion de la pagina que queremos cargar*/
export const linkPage = (id, page) => {
  const link = document.querySelector(id);//seleccionamos el enlace usando el id que recibimos por parametro
  link.addEventListener("click", () => page());//agregamos un eventListener para que al hacer clic ejecute la funcion de esa pagina
};