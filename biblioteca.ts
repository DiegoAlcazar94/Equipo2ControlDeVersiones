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


//Quien hace que.

/*

- Cesar Moya Mostrar libros
- Hector Alabau Buscar libros
- Toño Álvarez Prestar libros
- Joel Gómez Devolver libros
- Diego Alcázar Montar proyecto

*/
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

    console.log("Libro devuelto correctamente");
}