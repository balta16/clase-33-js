export default function ExecutionContext() {
  /*
        Contexto de ejecucion 


        this - Almacena la informacion del Objeto que esta ejecutando la funcion
            -> default - this guarda el Objeto global (window | global | globalThis)
            -> implicit (Contexto de Objeto) - this guarda la informacion del objeto que almacena la funcion
            -> Hard Binding - El this se "ata" al Objeto creado new
              -> new crea un nuevo objeto utilizando una funcion
            -> Explicit Binding - call, bind y apply
            -> ECMAScript 6 - Arrow function - No tienen this propio

        Pilares del POO
          -> Abstraccion
          -> Herencia
          -> Encapsulamiento
          -> Polimorfismo


        POO en JS
          -> POO basada en Prototipos
          -> No existen las clases
            -> Se crean funciones contructoras
          -> No existe herencia
            -> Se crean cadenas de prototipos utilizando el prototype de los objetos
          -> No se pueden crear interfaces
          -
    */

  function miFn() {
    console.log(this);
  }

  miFn();

  const miObj = {
    nombre: "Pepe",
    unaFn() {
      console.log(this);
    },
  };

  miObj.unaFn();

  const otroObj = {
    otraFn(cb) {
      cb();
    },
  };

  otroObj.otraFn(miFn);

  //Funcion constructora ("clase")
  function Persona(nombre) {
    this.nombre = nombre;
  }

  Persona.prototype.saludar = function (nombre) {
    console.log(`Hola, soy ${this.nombre}`);
  };

  const maria = new Persona("Maria");
  maria.saludar();

  /*
  Crear un nuevo objeto que tenga los valores almacenados en el prototype de la funcion persona (Herencia)

*/

  const Empleado = Object.create(new Persona("Pedro"));
  Empleado.trabajar = function () {
    console.log("Estoy trabajando");
  };
  Empleado.saludar();
  Empleado.trabajar();

  // const persona = new Persona("Maria"); // Crear un nuevo Objeto que se almacena en la variable persona con el this, vinculado a si mismo
  // persona.contexto();

  // const btn = document.getElementById("btn");
  // btn.addEventListener("click", (e) => {
  //   console.log(e.target);
  // });
}
