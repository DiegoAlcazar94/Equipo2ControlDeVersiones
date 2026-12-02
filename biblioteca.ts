interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
}
// Mas comentarios de prueba
const LIMITE_PRESTAMOS = 3;

const libros: Libro[] = [
  { id: 1, titulo: "El Hobbit", autor: "Tolkien", disponible: true },
  { id: 2, titulo: "Dune", autor: "Frank Herbert", disponible: true },
  { id: 3, titulo: "1984", autor: "George Orwell", disponible: false }
];

let prestamosActivos = 0;

// Función para implementar prestarlibro()
function prestarLibro(id: number) {
  const libro = libros.find((lib) => lib.id === id);
  if (libro && libro.disponible && prestamosActivos < LIMITE_PRESTAMOS) {
    libro.disponible = false;
    prestamosActivos++;
    console.log(`Libro prestado: ${libro.titulo}`);
  } else {
    console.log("No se puede prestar el libro.");
  }
}

//Función montaje y pruebas

function mostrarEstadoPrestamos(): void {
  console.log(`Préstamos activos: ${prestamosActivos} / ${LIMITE_PRESTAMOS}`);
}

function ejecutarPruebasBiblioteca(): void {
  console.log("--- Estado inicial ---");
  mostrarEstadoPrestamos();
}
//Quien hace que.

/*

- Cesar Moya Alumno 3
- Hector Alabau Alumno 1
- Toño Álvarez Alumno 2
- Joel Gómez Alumno 4
- Diego Alcázar Alumno 5

*/

function buscarLibro(titulo: string): Libro | undefined {
  return libros.find(libro => libro.titulo.toLowerCase() === titulo.toLowerCase());
}


// ALUMNO 4: Devolver un libro
function devolverLibro(id: number): void {
    const libro = libros.find(libro => libro.id === id);

    if (!libro) {
        console.log("El libro no existe");
        return;
    }

    if (libro.disponible) {
        console.log("El libro no está prestado");
        return;
    }

    libro.disponible = true;
    prestamosActivos--;

    console.log(`Libro devuelto: ${libro.titulo}`);
    console.log(`Préstamos activos: ${prestamosActivos}`);
}