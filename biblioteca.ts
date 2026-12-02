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
// Mi funcion para mostrar los libros funcion funcionisima
function mostrarLibros(): void {
  for (const libro of libros) {
  const estado = libro.disponible ? "Disponible" : "Prestado";
  console.log(`${libro.titulo} de ${libro.autor} → ${estado}`);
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