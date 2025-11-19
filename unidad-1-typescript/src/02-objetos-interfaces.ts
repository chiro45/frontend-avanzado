/**
 * UNIDAD 1: INTERFACES VS TYPE ALIASES
 * 
 * Este archivo cubre:
 * - Definición de interfaces
 * - Type aliases
 * - Diferencias y cuándo usar cada uno
 * - Extensión y composición
 */

// ============================================
// 1. INTERFACES
// ============================================

// Interface básica
interface Usuario {
  id: number;
  nombre: string;
  email: string;
  edad?: number; // Propiedad opcional
  readonly fechaRegistro: string; // Propiedad de solo lectura
}

// Uso de la interface
const usuario1: Usuario = {
  id: 1,
  nombre: "Ana Martínez",
  email: "ana@ejemplo.com",
  fechaRegistro: "2024-01-10"
};

// ❌ Error: no se puede modificar propiedad readonly
// usuario1.fechaRegistro = "2024-01-11";

// ✅ OK: se pueden modificar propiedades normales
usuario1.edad = 28;

// ============================================
// 2. EXTENDER INTERFACES
// ============================================

interface Persona {
  nombre: string;
  apellido: string;
  edad: number;
}

// Extender una interface
interface Empleado extends Persona {
  empleadoId: number;
  departamento: string;
  salario: number;
}

const empleado1: Empleado = {
  nombre: "Carlos",
  apellido: "González",
  edad: 35,
  empleadoId: 1001,
  departamento: "IT",
  salario: 75000
};

// Extender múltiples interfaces
interface Contactable {
  email: string;
  telefono: string;
}

interface Ubicable {
  direccion: string;
  ciudad: string;
  pais: string;
}

interface Cliente extends Persona, Contactable, Ubicable {
  clienteId: number;
  fechaRegistro: string;
}

const cliente1: Cliente = {
  nombre: "María",
  apellido: "López",
  edad: 42,
  email: "maria@ejemplo.com",
  telefono: "+54 261 123-4567",
  direccion: "Av. San Martín 123",
  ciudad: "Mendoza",
  pais: "Argentina",
  clienteId: 5001,
  fechaRegistro: "2024-02-01"
};

// ============================================
// 3. TYPE ALIASES
// ============================================

// Type alias básico
type Punto = {
  x: number;
  y: number;
};

const punto1: Punto = { x: 10, y: 20 };

// Type alias con propiedades opcionales y readonly
type Configuracion = {
  readonly tema: string;
  idioma: string;
  notificaciones?: boolean;
};

const config1: Configuracion = {
  tema: "oscuro",
  idioma: "es"
};

// ============================================
// 4. UNION TYPES CON TYPE ALIASES
// ============================================

// Type alias para union types
type Estado = "pendiente" | "en_proceso" | "completado" | "cancelado";
type ID = string | number;

type Tarea = {
  id: ID;
  titulo: string;
  descripcion: string;
  estado: Estado;
  prioridad: "baja" | "media" | "alta";
};

const tarea1: Tarea = {
  id: "TASK-001",
  titulo: "Implementar login",
  descripcion: "Crear sistema de autenticación",
  estado: "en_proceso",
  prioridad: "alta"
};

// ============================================
// 5. INTERSECTION TYPES
// ============================================

type ConTimestamps = {
  creadoEn: string;
  actualizadoEn: string;
};

type ConAuditoria = {
  creadoPor: string;
  modificadoPor: string;
};

// Intersection: combina múltiples types
type Producto = {
  id: number;
  nombre: string;
  precio: number;
} & ConTimestamps & ConAuditoria;

const producto1: Producto = {
  id: 1,
  nombre: "Laptop",
  precio: 999.99,
  creadoEn: "2024-01-15T10:00:00Z",
  actualizadoEn: "2024-01-15T10:00:00Z",
  creadoPor: "admin",
  modificadoPor: "admin"
};

// ============================================
// 6. INTERFACES VS TYPE ALIASES - DIFERENCIAS
// ============================================

// DIFERENCIA 1: Declaración fusionada (Declaration Merging)
// Solo funciona con INTERFACES

interface Animal {
  nombre: string;
}

interface Animal {
  edad: number;
}

// TypeScript fusiona ambas declaraciones
const miMascota: Animal = {
  nombre: "Max",
  edad: 5
};

// Con Type Alias esto daría ERROR:
// type Mascota = { nombre: string; }
// type Mascota = { edad: number; } // ❌ Error: Duplicate identifier

// DIFERENCIA 2: Interfaces solo para objetos
// Type Alias puede representar cualquier tipo

type StringONumber = string | number; // ✅ OK con type
// interface StringONumber = string | number; // ❌ Error con interface

type Callback = (data: string) => void; // ✅ OK con type
// interface Callback = (data: string) => void; // ❌ Error con interface

// DIFERENCIA 3: Extends vs Intersection
// Interfaces usan 'extends', Types usan '&'

interface BaseInterface {
  id: number;
}

interface ExtendidaInterface extends BaseInterface {
  nombre: string;
}

type BaseType = {
  id: number;
};

type ExtendidaType = BaseType & {
  nombre: string;
};

// ============================================
// 7. EJEMPLOS PRÁCTICOS
// ============================================

// Ejemplo 1: Sistema de Blog con Interfaces

interface Post {
  id: number;
  titulo: string;
  contenido: string;
  autorId: number;
  publicado: boolean;
  fechaCreacion: string;
}

interface Autor {
  id: number;
  nombre: string;
  email: string;
  bio?: string;
}

interface Comentario {
  id: number;
  postId: number;
  autorId: number;
  contenido: string;
  fecha: string;
}

// Extender para crear versión completa
interface PostCompleto extends Post {
  autor: Autor;
  comentarios: Comentario[];
  etiquetas: string[];
}

const postCompleto: PostCompleto = {
  id: 1,
  titulo: "Introducción a TypeScript",
  contenido: "TypeScript es un superset de JavaScript...",
  autorId: 101,
  publicado: true,
  fechaCreacion: "2024-01-10",
  autor: {
    id: 101,
    nombre: "Juan Developer",
    email: "juan@dev.com",
    bio: "Desarrollador Full Stack"
  },
  comentarios: [
    {
      id: 1,
      postId: 1,
      autorId: 102,
      contenido: "¡Excelente artículo!",
      fecha: "2024-01-11"
    }
  ],
  etiquetas: ["typescript", "programación", "web"]
};

// Ejemplo 2: E-commerce con Type Aliases

type Moneda = "USD" | "EUR" | "ARS" | "BRL";

type Precio = {
  valor: number;
  moneda: Moneda;
};

type Dimensiones = {
  largo: number;
  ancho: number;
  alto: number;
  unidad: "cm" | "m" | "in";
};

type ProductoEcommerce = {
  id: string;
  nombre: string;
  descripcion: string;
  precio: Precio;
  stock: number;
  imagenes: string[];
  dimensiones?: Dimensiones;
  categoria: string;
  subcategoria?: string;
};

const productoEcommerce: ProductoEcommerce = {
  id: "PROD-001",
  nombre: "Silla de Oficina Ergonómica",
  descripcion: "Silla con soporte lumbar y reposabrazos ajustables",
  precio: {
    valor: 299.99,
    moneda: "USD"
  },
  stock: 50,
  imagenes: [
    "https://ejemplo.com/img1.jpg",
    "https://ejemplo.com/img2.jpg"
  ],
  dimensiones: {
    largo: 60,
    ancho: 60,
    alto: 120,
    unidad: "cm"
  },
  categoria: "Oficina",
  subcategoria: "Sillas"
};

// Ejemplo 3: API Response Types

type APIResponse<T> = {
  success: boolean;
  data: T;
  message: string;
  timestamp: string;
};

type ErrorResponse = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
};

type UsuarioAPI = {
  id: number;
  username: string;
  email: string;
  perfil: {
    nombre: string;
    apellido: string;
    avatar?: string;
  };
};

const respuestaExitosa: APIResponse<UsuarioAPI> = {
  success: true,
  data: {
    id: 1,
    username: "jperez",
    email: "juan@ejemplo.com",
    perfil: {
      nombre: "Juan",
      apellido: "Pérez"
    }
  },
  message: "Usuario obtenido correctamente",
  timestamp: "2024-01-15T10:30:00Z"
};

const respuestaError: ErrorResponse = {
  success: false,
  error: {
    code: "USER_NOT_FOUND",
    message: "El usuario no existe",
    details: { requestedId: 999 }
  },
  timestamp: "2024-01-15T10:31:00Z"
};

// ============================================
// 8. BUENAS PRÁCTICAS
// ============================================

// ✅ USAR INTERFACES cuando:
// - Defines la forma de un objeto
// - Necesitas extender o implementar
// - Trabajas con clases
// - Quieres aprovechar declaration merging (casos específicos)

// ✅ USAR TYPE ALIASES cuando:
// - Necesitas union types o intersection types
// - Trabajas con tipos primitivos, tuplas, funciones
// - Necesitas tipos más complejos (mapped types, conditional types)
// - Quieres alias para tipos existentes

// Recomendación general moderna:
// - Interfaces para objetos y clases
// - Type aliases para todo lo demás
// - Ser consistente en el proyecto

// ============================================
// 9. INDEX SIGNATURES
// ============================================

// Interface con index signature
interface Diccionario {
  [key: string]: string;
}

const traducciones: Diccionario = {
  hello: "hola",
  goodbye: "adiós",
  thanks: "gracias"
};

// Type con index signature y propiedades fijas
type ConfigApp = {
  appName: string;
  version: string;
  [key: string]: string | number | boolean; // Otras propiedades dinámicas
};

const miConfig: ConfigApp = {
  appName: "MiApp",
  version: "1.0.0",
  debug: true,
  puerto: 3000,
  timeout: 5000
};

// ============================================
// 10. CALLABLE INTERFACES (Interfaces llamables)
// ============================================

// Interface para funciones
interface FuncionSuma {
  (a: number, b: number): number;
}

const suma: FuncionSuma = (a, b) => a + b;

console.log(suma(5, 3)); // 8

// Interface con propiedades y callable
interface Logger {
  (mensaje: string): void;
  nivel: "info" | "warn" | "error";
  timestamp: boolean;
}

// Esto es más común con type:
type LoggerFn = {
  (mensaje: string): void;
  nivel: "info" | "warn" | "error";
  timestamp: boolean;
};

export type { 
  Usuario, 
  Empleado, 
  Cliente, 
  Producto, 
  Estado, 
  Tarea,
  APIResponse,
  ErrorResponse 
};
