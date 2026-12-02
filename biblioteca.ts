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

//Quien hace que.

/*

- Cesar Moya Mostrar libros
- Hector Alabau Buscar libros
- Toño Álvarez Prestar libros
- Joel Gómez Devolver libros
- Diego Alcázar Montar proyecto

*/