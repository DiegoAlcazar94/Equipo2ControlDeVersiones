interface Libro {
  id: number;
  titulo: string;
  autor: string;
  categoria?: string;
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

function agregarLibro(titulo: string, autor: string, categoria: string): Libro {
  const tituloNormalizado = titulo.trim().toLocaleLowerCase();
  const libroExistente = libros.find(
    (libro) => libro.titulo.trim().toLocaleLowerCase() === tituloNormalizado
  );

  if (libroExistente) {
    throw new Error(`Ya existe un libro con el título "${libroExistente.titulo}".`);
  }

  const nuevoLibro: Libro = {
    id: Math.max(0, ...libros.map((libro) => libro.id)) + 1,
    titulo,
    autor,
    categoria,
    disponible: true
  };

  libros.push(nuevoLibro);
  console.log(`Libro añadido correctamente: ${nuevoLibro.titulo}`);
  return nuevoLibro;
}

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