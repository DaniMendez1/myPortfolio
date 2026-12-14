/*creamos y exportamos la funcion cleanPage para vaciar el contenido de un elemento antes de pintar una pagina nueva. container es el elemento HTML que queremos limpiar (por ejemplo main)*/
export const cleanPage = (container) => {
  container.innerHTML = "";//borramos todo el HTML que haya dentro del container dejandolo vacio
};