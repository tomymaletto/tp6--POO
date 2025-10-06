class Tarea{
    constructor(titulo,descripcion){
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.completado = false;
    }

    marcarCompleta(){
        this.completado = !this.completado;
    }

    getTitulo(){
        return this.titulo;
    }

    getDescripcion(){
        return this.descripcion;
    }

    getCompletado(){
        return this.completado;
    }

}

var tarea;
var lista = []

function enviar(){
    var titulo = document.getElementById("titulo").value;
    var descripcion = document.getElementById("descripcion").value;
    
    tarea = new Tarea(titulo,descripcion)
    lista.push(tarea)

    listarTareas()
}



function listarTareas(){
    
    var contenedor = document.getElementById("contenedor");

    contenedor.innerHTML = "";
    for(var i = 0; i < lista.length; i++){
       
        tarea = lista[i];

        contenedor.innerHTML += tarea.getTitulo() +" - " + tarea.getDescripcion()+ " - "
        if (tarea.getCompletado()){
            contenedor.innerHTML += "Completo"
        }else{
            contenedor.innerHTML += "Incompleto"
        }
        
        contenedor.innerHTML += "<button onclick='cambiarCondicion(" + i + ")'>Cambiar Condicion</button>" + "<br>";
    }
}

function cambiarCondicion(indice){
    lista[indice].marcarCompleta()

    listarTareas()
}


