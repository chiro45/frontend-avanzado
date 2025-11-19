/**
 * EJEMPLOS DE USO - UNIDAD 1: FUNDAMENTOS DE TYPESCRIPT
 * 
 * Este archivo demuestra el uso de todos los conceptos vistos en la unidad.
 * Ejecutar con: npm run dev
 */

console.log("=".repeat(60));
console.log("UNIDAD 1: FUNDAMENTOS DE TYPESCRIPT - EJEMPLOS");
console.log("=".repeat(60));

// ============================================
// EJEMPLO 1: TIPOS BÁSICOS
// ============================================

console.log("\n📝 EJEMPLO 1: Tipos Básicos\n");

const estudiante: {
  readonly id: number;
  nombre: string;
  edad: number;
  carrera: string;
  promedio: number;
  materias: string[];
  activo: boolean;
} = {
  id: 1001,
  nombre: "Ana García",
  edad: 22,
  carrera: "Desarrollo de Software",
  promedio: 8.5,
  materias: ["Programación", "Base de Datos", "Frontend Avanzado"],
  activo: true
};

console.log("Estudiante:", estudiante.nombre);
console.log("Promedio:", estudiante.promedio);
console.log("Materias:", estudiante.materias.join(", "));

// ============================================
// EJEMPLO 2: INTERFACES Y EXTENSIÓN
// ============================================

console.log("\n📝 EJEMPLO 2: Interfaces\n");

interface Vehiculo {
  marca: string;
  modelo: string;
  anio: number;
}

interface Auto extends Vehiculo {
  cantidadPuertas: number;
  tipoTransmision: "manual" | "automatica";
}

const miAuto: Auto = {
  marca: "Toyota",
  modelo: "Corolla",
  anio: 2023,
  cantidadPuertas: 4,
  tipoTransmision: "automatica"
};

console.log(`Auto: ${miAuto.marca} ${miAuto.modelo} (${miAuto.anio})`);
console.log(`Transmisión: ${miAuto.tipoTransmision}`);

// ============================================
// EJEMPLO 3: UNION TYPES Y LITERAL TYPES
// ============================================

console.log("\n📝 EJEMPLO 3: Union Types\n");

type EstadoPedido = "pendiente" | "procesando" | "enviado" | "entregado" | "cancelado";

interface Pedido {
  id: number;
  estado: EstadoPedido;
  items: string[];
  total: number;
}

const pedido: Pedido = {
  id: 1234,
  estado: "procesando",
  items: ["Laptop", "Mouse", "Teclado"],
  total: 1500
};

function obtenerMensajeEstado(estado: EstadoPedido): string {
  switch (estado) {
    case "pendiente":
      return "⏳ Su pedido está pendiente de procesamiento";
    case "procesando":
      return "📦 Estamos preparando su pedido";
    case "enviado":
      return "🚚 Su pedido está en camino";
    case "entregado":
      return "✅ Pedido entregado exitosamente";
    case "cancelado":
      return "❌ Pedido cancelado";
  }
}

console.log(`Pedido #${pedido.id}: ${obtenerMensajeEstado(pedido.estado)}`);

// ============================================
// EJEMPLO 4: DISCRIMINATED UNIONS
// ============================================

console.log("\n📝 EJEMPLO 4: Discriminated Unions\n");

type RespuestaExito = {
  tipo: "exito";
  data: unknown;
  mensaje: string;
};

type RespuestaError = {
  tipo: "error";
  codigo: string;
  mensaje: string;
};

type Respuesta = RespuestaExito | RespuestaError;

function procesarRespuesta(respuesta: Respuesta): void {
  if (respuesta.tipo === "exito") {
    console.log("✅", respuesta.mensaje);
    console.log("Datos:", respuesta.data);
  } else {
    console.log("❌", respuesta.mensaje);
    console.log("Código de error:", respuesta.codigo);
  }
}

const respuesta1: Respuesta = {
  tipo: "exito",
  data: { id: 1, nombre: "Usuario" },
  mensaje: "Operación completada"
};

const respuesta2: Respuesta = {
  tipo: "error",
  codigo: "ERR_404",
  mensaje: "Recurso no encontrado"
};

procesarRespuesta(respuesta1);
procesarRespuesta(respuesta2);

// ============================================
// EJEMPLO 5: FUNCIONES TIPADAS
// ============================================

console.log("\n📝 EJEMPLO 5: Funciones Tipadas\n");

// Función con parámetros opcionales
function calcularDescuento(precio: number, descuento?: number): number {
  if (descuento) {
    return precio - (precio * descuento / 100);
  }
  return precio;
}

console.log("Precio sin descuento:", calcularDescuento(100));
console.log("Precio con 20% descuento:", calcularDescuento(100, 20));

// Función con rest parameters
function sumarTodos(...numeros: number[]): number {
  return numeros.reduce((sum, n) => sum + n, 0);
}

console.log("Suma de 1,2,3,4,5:", sumarTodos(1, 2, 3, 4, 5));

// Function type
type Validador = (valor: string) => { valido: boolean; error?: string };

const validarEmail: Validador = (email) => {
  if (!email.includes("@")) {
    return { valido: false, error: "Email debe contener @" };
  }
  return { valido: true };
};

const resultado = validarEmail("usuario@ejemplo.com");
console.log("Validación email:", resultado.valido ? "✅ Válido" : `❌ ${resultado.error}`);

// ============================================
// EJEMPLO 6: GENÉRICOS BÁSICOS
// ============================================

console.log("\n📝 EJEMPLO 6: Genéricos Básicos\n");

function primerElemento<T>(array: T[]): T | undefined {
  return array[0];
}

const numeros = [1, 2, 3, 4, 5];
const nombres = ["Ana", "Luis", "María"];

console.log("Primer número:", primerElemento(numeros));
console.log("Primer nombre:", primerElemento(nombres));

// ============================================
// EJEMPLO 7: CASO PRÁCTICO COMPLETO
// ============================================

console.log("\n📝 EJEMPLO 7: Sistema de Biblioteca (Caso Completo)\n");

type EstadoLibro = "disponible" | "prestado" | "reservado";

interface Libro {
  readonly id: number;
  titulo: string;
  autor: string;
  isbn: string;
  estado: EstadoLibro;
  ejemplares: number;
  disponibles: number;
}

interface Usuario {
  readonly id: number;
  nombre: string;
  email: string;
  librosPrestados: number;
  limitePrestamos: number;
}

interface Prestamo {
  libroId: number;
  usuarioId: number;
  fechaPrestamo: string;
  fechaDevolucion: string;
  devuelto: boolean;
}

// Datos de ejemplo
const libro: Libro = {
  id: 1,
  titulo: "Clean Code",
  autor: "Robert C. Martin",
  isbn: "978-0132350884",
  estado: "disponible",
  ejemplares: 3,
  disponibles: 2
};

const usuario: Usuario = {
  id: 101,
  nombre: "Carlos Mendoza",
  email: "carlos@universidad.edu",
  librosPrestados: 1,
  limitePrestamos: 3
};

// Funciones del sistema
function puedePrestarse(libro: Libro, usuario: Usuario): {
  puede: boolean;
  motivo?: string;
} {
  if (libro.disponibles === 0) {
    return { puede: false, motivo: "No hay ejemplares disponibles" };
  }
  
  if (usuario.librosPrestados >= usuario.limitePrestamos) {
    return { puede: false, motivo: "Usuario alcanzó límite de préstamos" };
  }
  
  return { puede: true };
}

function registrarPrestamo(libro: Libro, usuario: Usuario): Prestamo | null {
  const verificacion = puedePrestarse(libro, usuario);
  
  if (!verificacion.puede) {
    console.log(`❌ No se puede prestar: ${verificacion.motivo}`);
    return null;
  }
  
  const prestamo: Prestamo = {
    libroId: libro.id,
    usuarioId: usuario.id,
    fechaPrestamo: new Date().toISOString().split('T')[0],
    fechaDevolucion: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    devuelto: false
  };
  
  // Actualizar estado
  libro.disponibles--;
  usuario.librosPrestados++;
  
  console.log(`✅ Préstamo registrado exitosamente`);
  console.log(`   Libro: ${libro.titulo}`);
  console.log(`   Usuario: ${usuario.nombre}`);
  console.log(`   Devolver antes de: ${prestamo.fechaDevolucion}`);
  
  return prestamo;
}

// Ejecutar ejemplo
registrarPrestamo(libro, usuario);
console.log(`\nEjemplares disponibles ahora: ${libro.disponibles}`);
console.log(`Libros prestados del usuario: ${usuario.librosPrestados}`);

// ============================================
// FIN DE EJEMPLOS
// ============================================

console.log("\n" + "=".repeat(60));
console.log("✅ Todos los ejemplos ejecutados correctamente");
console.log("=".repeat(60) + "\n");

export {};
