const titulo = document.getElementById("titulo");
const boton = document.getElementById("btx")

function togglePaginaInvisible(boton) {
  const todos = document.body.querySelectorAll('*');
  const ocultar = boton.dataset.oculto !== 'true';

  todos.forEach((elemento) => {
    if (elemento.contains(boton)) {
      return;
    }

    if (ocultar) {
      elemento.dataset.prevVisibility = elemento.style.visibility;
      elemento.style.visibility = 'hidden';
    } else {
      elemento.style.visibility = elemento.dataset.prevVisibility || '';
    }
  });

  boton.dataset.oculto = ocultar ? 'true' : 'false';
}            
// Agregar eventos para cambiar el color cuando se pasa el mouse por encima y restaurar el color cuando se saca el mouse
        
titulo.addEventListener("mouseover", function () { 
    
    cambiarColor(titulo);
    
});
        
titulo.addEventListener("mouseout", function () { 
    
    restaurarColor(titulo);
    
});

boton.addEventListener("click", function (){
    delete_all()
});

// Función para cambiar el color del título    
function cambiarColor(elementox){
    elementox.style.color = "aliceblue" // Cambiar el color del texto a rojo
}
// Función para restaurar el color original del título  
function restaurarColor(elementox){
    elementox.style.color = ""; // Cambiar el color del texto a azul
}

//otra funcion
function delete_all(elementos){
    elementos.opacity.value = 0;
}