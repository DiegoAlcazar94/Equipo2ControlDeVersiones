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

