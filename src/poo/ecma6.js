export default function ecma6() {
  /*
        ECMA 6
            -> Palabra reservada class, simplifica la creacion de funciones constructoras 
            -> Palabra reservada extends simplifica la creacion de cadena de prototipo
            -> ECMAScript 22
                -> # - Declarar atributos privados 

        Typescript
            -> Superset de JS creada por Microsoft
            -> Envuelve JS y le agrega funcionalidades y tipado fuerte y estatico
    */

  class Persona {
    // Atributos
    nombre;
    #apellido;

    constructor(nombre, apellido) {
      this.nombre = nombre;
      this.apellido = apellido;
    }

    saludar() {
      console.log(`Hola mi nombre es ${this.nombre} ${this.#apellido}`);
    }
  }

  const maria = new Persona("Maria", "Perez");
  maria.saludar();

  class Empleado extends Persona {
    constructor(nombre, apellido) {
      super(nombre, apellido);
    }
    trabajar() {
      console.log(`${this.nombre} esta trabajando`);
    }
  }

  const empleado = new Empleado("Pedro", "Martinez");
  empleado.saludar();
  empleado.trabajar();
}
