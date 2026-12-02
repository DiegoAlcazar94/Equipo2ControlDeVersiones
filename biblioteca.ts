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

let prestamos = 0;

function prestarLibro(id: number): void {

    // Buscar el libro por ID
    let libro = libros.find(libro => libro.id === id);

    if (!libro) {
        console.log("El libro no existe");
        return;
    }

    if (!libro.disponible) {
        console.log("El libro no está disponible");
        return;
    }

    if (prestamos >= LIMITE_PRESTAMOS) {
        console.log("Se ha alcanzado el límite de préstamos");
        return;
    }

    libro.disponible = false;
    prestamos++;

    console.log("Libro prestado correctamente");
}

//Función montaje y pruebas

function mostrarEstadoPrestamos(): void {
  console.log(`Préstamos activos: ${prestamosActivos} / ${LIMITE_PRESTAMOS}`);
}

function ejecutarPruebasBiblioteca(): void {
  console.log("--- Estado inicial ---");
  mostrarEstadoPrestamos();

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

