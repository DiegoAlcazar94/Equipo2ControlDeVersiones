interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
}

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

//Quien hace que.

/*

- Cesar Moya Mostrar libros
- Hector Alabau Buscar libros
- Toño Álvarez Prestar libros
- Joel Gómez Devolver libros
- Diego Alcázar Montar proyecto

*/

function buscarLibro(titulo: string): Libro | undefined {
  return libros.find(libro => libro.titulo.toLowerCase() === titulo.toLowerCase());
}

