/**
 * UNIDAD 1: TIPOS BÁSICOS EN TYPESCRIPT
 * 
 * Este archivo cubre:
 * - Tipos primitivos
 * - Arrays y tuplas
 * - Objetos básicos
 * - Tipado de variables
 */

// ============================================
// 1. TIPOS PRIMITIVOS
// ============================================

// String
let nombre: string = "Juan";
let apellido: string = 'Pérez';
let nombreCompleto: string = `${nombre} ${apellido}`; // Template literals

// Number (incluye enteros, decimales, hex, binarios)
let edad: number = 25;
let precio: number = 99.99;
let hexadecimal: number = 0xf00d;
let binario: number = 0b1010;

// Boolean
let activo: boolean = true;
let completado: boolean = false;

// Null y Undefined
let nulo: null = null;
let indefinido: undefined = undefined;

// ============================================
// 2. ARRAYS
// ============================================

// Array de números - Forma 1
let numeros: number[] = [1, 2, 3, 4, 5];

// Array de números - Forma 2 (Generic)
let otrosNumeros: Array<number> = [10, 20, 30];

// Array de strings
let nombres: string[] = ["Ana", "Luis", "María"];

// Array mixto usando union types (lo veremos después)
let mixto: (string | number)[] = [1, "dos", 3, "cuatro"];

// Array de objetos
let usuarios: { id: number; nombre: string }[] = [
  { id: 1, nombre: "Pedro" },
  { id: 2, nombre: "Laura" }
];

// ============================================
// 3. TUPLAS
// ============================================

// Tupla: array con tipos fijos en posiciones específicas
let persona: [string, number] = ["Carlos", 30];

// Acceso a elementos (type-safe)
let nombrePersona: string = persona[0]; // ✅ OK
let edadPersona: number = persona[1];   // ✅ OK

// ❌ Error: Type 'number' is not assignable to type 'string'
// persona[0] = 123;

// Tupla con más elementos
let empleado: [number, string, boolean] = [1, "Ana García", true];

// Tupla con labels (TypeScript 4.0+)
let coordenada: [x: number, y: number] = [10, 20];

// ============================================
// 4. OBJETOS BÁSICOS
// ============================================

// Objeto con tipado inline
let producto: { 
  id: number; 
  nombre: string; 
  precio: number;
  enStock: boolean;
} = {
  id: 1,
  nombre: "Laptop",
  precio: 999.99,
  enStock: true
};

// Objeto con propiedades opcionales
let libro: {
  titulo: string;
  autor: string;
  isbn?: string; // ? = opcional
} = {
  titulo: "1984",
  autor: "George Orwell"
  // isbn es opcional, no es necesario incluirlo
};

// Objeto con propiedades readonly
let config: {
  readonly apiUrl: string;
  timeout: number;
} = {
  apiUrl: "https://api.ejemplo.com",
  timeout: 5000
};

// ❌ Error: Cannot assign to 'apiUrl' because it is a read-only property
// config.apiUrl = "otra-url";

// ✅ OK: timeout no es readonly
config.timeout = 10000;

// ============================================
// 5. TYPE INFERENCE (Inferencia de tipos)
// ============================================

// TypeScript infiere el tipo automáticamente
let ciudad = "Mendoza"; // TypeScript infiere: string
let temperatura = 25;   // TypeScript infiere: number
let disponible = true;  // TypeScript infiere: boolean

// ❌ Error: Type 'number' is not assignable to type 'string'
// ciudad = 123;

// Inferencia en arrays
let colores = ["rojo", "verde", "azul"]; // string[]
colores.push("amarillo"); // ✅ OK
// colores.push(123); // ❌ Error

// ============================================
// 6. ANY Y UNKNOWN
// ============================================

// ANY: Desactiva el type checking (evitar en lo posible)
let cualquierCosa: any = "texto";
cualquierCosa = 123;        // ✅ OK
cualquierCosa = true;       // ✅ OK
cualquierCosa.metodoInexistente(); // ✅ Compila (pero fallará en runtime)

// UNKNOWN: Tipo seguro para valores desconocidos
let valorDesconocido: unknown = "algo";
valorDesconocido = 456;     // ✅ OK

// ❌ Error: Object is of type 'unknown'
// valorDesconocido.toUpperCase();

// Necesitamos verificar el tipo primero (type guard)
if (typeof valorDesconocido === "string") {
  console.log(valorDesconocido.toUpperCase()); // ✅ OK aquí
}

// ============================================
// 7. VOID, NEVER
// ============================================

// VOID: para funciones que no retornan nada
function saludar(): void {
  console.log("Hola!");
  // No retorna nada
}

// NEVER: para funciones que nunca retornan (error o loop infinito)
function error(mensaje: string): never {
  throw new Error(mensaje);
  // Esta función nunca retorna normalmente
}

function loopInfinito(): never {
  while (true) {
    // Loop infinito
  }
}

// ============================================
// 8. EJEMPLOS PRÁCTICOS
// ============================================

// Ejemplo 1: Sistema de productos
let productoCatalogo: {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categorias: string[];
  activo: boolean;
} = {
  id: 101,
  nombre: "Teclado Mecánico",
  precio: 89.99,
  stock: 15,
  categorias: ["Electrónica", "Gaming", "Periféricos"],
  activo: true
};

// Ejemplo 2: Usuario del sistema
let usuario: {
  id: number;
  username: string;
  email: string;
  edad?: number; // Opcional
  roles: string[];
  fechaCreacion: string;
  activo: boolean;
} = {
  id: 1,
  username: "jperez",
  email: "juan@ejemplo.com",
  roles: ["user", "admin"],
  fechaCreacion: "2024-01-15",
  activo: true
};

// Ejemplo 3: Configuración de aplicación
let appConfig: {
  readonly appName: string;
  readonly version: string;
  apiEndpoint: string;
  features: {
    darkMode: boolean;
    notifications: boolean;
    analytics: boolean;
  };
} = {
  appName: "MiApp",
  version: "1.0.0",
  apiEndpoint: "https://api.miapp.com",
  features: {
    darkMode: true,
    notifications: false,
    analytics: true
  }
};

// ============================================
// 9. ERRORES COMUNES Y CÓMO EVITARLOS
// ============================================

// ❌ Error común 1: Reasignar a tipo diferente
let numero: number = 10;
// numero = "texto"; // Error!

// ✅ Solución: mantener el tipo o usar union types
let valor: number | string = 10;
valor = "texto"; // OK

// ❌ Error común 2: Propiedades faltantes en objeto
let user: { id: number; name: string } = {
  id: 1
  // Falta 'name' - Error!
};

// ✅ Solución: incluir todas las propiedades o hacerlas opcionales
let userCorrecto: { id: number; name?: string } = {
  id: 1
};

// ❌ Error común 3: Modificar array readonly
const numerosConstantes: readonly number[] = [1, 2, 3];
// numerosConstantes.push(4); // Error!

// ✅ Solución: usar array normal si necesitas mutabilidad
const numerosMutables: number[] = [1, 2, 3];
numerosMutables.push(4); // OK

export {};
