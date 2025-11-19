/**
 * UNIDAD 1: TIPADO DE FUNCIONES
 * 
 * Este archivo cubre:
 * - Declaración y tipado de funciones
 * - Parámetros opcionales y por defecto
 * - Rest parameters
 * - Function overloading
 * - Tipos de retorno
 */

// ============================================
// 1. FUNCIONES BÁSICAS
// ============================================

// Función con tipos explícitos
function sumar(a: number, b: number): number {
  return a + b;
}

// Arrow function con tipos
const restar = (a: number, b: number): number => {
  return a - b;
};

// Arrow function con retorno implícito
const multiplicar = (a: number, b: number): number => a * b;

// Función sin retorno (void)
function saludar(nombre: string): void {
  console.log(`Hola, ${nombre}!`);
}

// ============================================
// 2. PARÁMETROS OPCIONALES
// ============================================

function crearUsuario(nombre: string, edad?: number): object {
  return {
    nombre,
    edad: edad || null
  };
}

crearUsuario("Ana"); // ✅ OK
crearUsuario("Luis", 25); // ✅ OK

// ============================================
// 3. PARÁMETROS CON VALORES POR DEFECTO
// ============================================

function calcularDescuento(precio: number, descuento: number = 0): number {
  return precio - (precio * descuento / 100);
}

console.log(calcularDescuento(100)); // 100 (sin descuento)
console.log(calcularDescuento(100, 20)); // 80 (20% descuento)

// Múltiples parámetros por defecto
function configurarApp(
  nombre: string,
  puerto: number = 3000,
  ssl: boolean = false
): object {
  return { nombre, puerto, ssl };
}

// ============================================
// 4. REST PARAMETERS
// ============================================

function sumarTodos(...numeros: number[]): number {
  return numeros.reduce((acc, num) => acc + num, 0);
}

console.log(sumarTodos(1, 2, 3)); // 6
console.log(sumarTodos(10, 20, 30, 40)); // 100

// Rest parameters con otros parámetros
function crearMensaje(usuario: string, ...mensajes: string[]): string {
  return `${usuario}: ${mensajes.join(", ")}`;
}

console.log(crearMensaje("Ana", "Hola", "¿Cómo estás?", "Adiós"));

// ============================================
// 5. TIPOS DE FUNCIÓN (Function Types)
// ============================================

// Type alias para función
type OperacionMatematica = (a: number, b: number) => number;

const division: OperacionMatematica = (a, b) => a / b;
const potencia: OperacionMatematica = (a, b) => Math.pow(a, b);

// Función como parámetro (callback)
function ejecutarOperacion(
  a: number,
  b: number,
  operacion: OperacionMatematica
): number {
  return operacion(a, b);
}

console.log(ejecutarOperacion(10, 2, division)); // 5
console.log(ejecutarOperacion(2, 3, potencia)); // 8

// ============================================
// 6. CALLBACKS Y PROMESAS
// ============================================

// Callback simple
type Callback = (error: Error | null, resultado?: string) => void;

function leerArchivo(ruta: string, callback: Callback): void {
  // Simulación
  if (ruta === "") {
    callback(new Error("Ruta vacía"));
  } else {
    callback(null, "Contenido del archivo");
  }
}

// Promesas
async function obtenerDatos(url: string): Promise<object> {
  const respuesta = await fetch(url);
  return respuesta.json();
}

// Función que retorna promesa con tipo específico
type Usuario = {
  id: number;
  nombre: string;
  email: string;
};

async function obtenerUsuario(id: number): Promise<Usuario> {
  // Simulación
  return {
    id,
    nombre: "Juan",
    email: "juan@ejemplo.com"
  };
}

// ============================================
// 7. FUNCTION OVERLOADING (Sobrecarga)
// ============================================

// Firmas de sobrecarga
function formatear(valor: string): string;
function formatear(valor: number): string;
function formatear(valor: boolean): string;

// Implementación
function formatear(valor: string | number | boolean): string {
  if (typeof valor === "string") {
    return valor.toUpperCase();
  } else if (typeof valor === "number") {
    return valor.toFixed(2);
  } else {
    return valor ? "Sí" : "No";
  }
}

console.log(formatear("hola")); // "HOLA"
console.log(formatear(3.14159)); // "3.14"
console.log(formatear(true)); // "Sí"

// Sobrecarga con diferentes tipos de retorno
function procesar(valor: string): string;
function procesar(valor: number): number;
function procesar(valor: string | number): string | number {
  if (typeof valor === "string") {
    return valor.toUpperCase();
  }
  return valor * 2;
}

// ============================================
// 8. GENÉRICOS EN FUNCIONES (Preview)
// ============================================

// Función genérica simple
function identidad<T>(valor: T): T {
  return valor;
}

const numero = identidad<number>(42);
const texto = identidad<string>("hola");
const booleano = identidad(true); // Type inference

// Función genérica con array
function primerElemento<T>(arr: T[]): T | undefined {
  return arr[0];
}

const primerNumero = primerElemento([1, 2, 3]); // number | undefined
const primerNombre = primerElemento(["Ana", "Luis"]); // string | undefined

// ============================================
// 9. EJEMPLOS PRÁCTICOS
// ============================================

// Validador de formularios
type ResultadoValidacion = {
  valido: boolean;
  errores: string[];
};

function validarEmail(email: string): ResultadoValidacion {
  const errores: string[] = [];
  
  if (email.length === 0) {
    errores.push("El email no puede estar vacío");
  }
  
  if (!email.includes("@")) {
    errores.push("El email debe contener @");
  }
  
  if (!email.includes(".")) {
    errores.push("El email debe contener un dominio válido");
  }
  
  return {
    valido: errores.length === 0,
    errores
  };
}

// Transformador de datos
type Producto = {
  id: number;
  nombre: string;
  precio: number;
};

type ProductoDTO = {
  id: string;
  name: string;
  price: string;
};

function transformarProducto(producto: Producto): ProductoDTO {
  return {
    id: producto.id.toString(),
    name: producto.nombre,
    price: `$${producto.precio.toFixed(2)}`
  };
}

// Filtrador genérico
function filtrar<T>(
  array: T[],
  predicado: (item: T) => boolean
): T[] {
  return array.filter(predicado);
}

const numeros = [1, 2, 3, 4, 5, 6];
const pares = filtrar(numeros, num => num % 2 === 0);

// Mapeador con transformación
function mapear<T, U>(
  array: T[],
  transformador: (item: T) => U
): U[] {
  return array.map(transformador);
}

const nombres = ["ana", "luis", "maría"];
const mayusculas = mapear(nombres, nombre => nombre.toUpperCase());

// ============================================
// 10. ASYNC/AWAIT TIPADO
// ============================================

type ApiResponse<T> = {
  data: T;
  status: number;
  mensaje: string;
};

async function fetchAPI<T>(url: string): Promise<ApiResponse<T>> {
  try {
    const respuesta = await fetch(url);
    const data = await respuesta.json();
    
    return {
      data,
      status: respuesta.status,
      mensaje: "OK"
    };
  } catch (error) {
    throw new Error(`Error al obtener datos: ${error}`);
  }
}

// Uso
type Post = {
  id: number;
  titulo: string;
  contenido: string;
};

async function obtenerPosts(): Promise<Post[]> {
  const respuesta = await fetchAPI<Post[]>("https://api.ejemplo.com/posts");
  return respuesta.data;
}

// ============================================
// 11. HIGHER ORDER FUNCTIONS
// ============================================

// Función que retorna función
function crearMultiplicador(factor: number): (x: number) => number {
  return (x: number) => x * factor;
}

const duplicar = crearMultiplicador(2);
const triplicar = crearMultiplicador(3);

console.log(duplicar(5)); // 10
console.log(triplicar(5)); // 15

// Composición de funciones
function componer<A, B, C>(
  f: (x: B) => C,
  g: (x: A) => B
): (x: A) => C {
  return (x: A) => f(g(x));
}

const agregarUno = (x: number) => x + 1;
const duplicarNum = (x: number) => x * 2;

const agregarUnoYDuplicar = componer(duplicarNum, agregarUno);
console.log(agregarUnoYDuplicar(5)); // 12 (5 + 1 = 6, 6 * 2 = 12)

// ============================================
// 12. DECORATORS PATTERN CON FUNCIONES
// ============================================

type FuncionConLog = {
  (...args: any[]): any;
  _llamadas: number;
};

function conLog<T extends (...args: any[]) => any>(
  fn: T
): T & { _llamadas: number } {
  let llamadas = 0;
  
  const funcionConLog = ((...args: any[]) => {
    llamadas++;
    console.log(`Llamada #${llamadas} a ${fn.name} con args:`, args);
    return fn(...args);
  }) as T & { _llamadas: number };
  
  Object.defineProperty(funcionConLog, '_llamadas', {
    get: () => llamadas
  });
  
  return funcionConLog;
}

const sumarConLog = conLog(sumar);
sumarConLog(2, 3);
sumarConLog(5, 7);

// ============================================
// 13. BUENAS PRÁCTICAS
// ============================================

// ✅ HACER: Tipar explícitamente los parámetros
function procesar(dato: string): void { }

// ❌ EVITAR: Parámetros sin tipo (implícito any)
// function procesar(dato) { } 

// ✅ HACER: Usar tipos de retorno explícitos en funciones públicas
export function calcular(x: number): number {
  return x * 2;
}

// ✅ OK: Type inference en funciones privadas/locales
const privada = (x: number) => x * 2; // Retorno inferido

// ✅ HACER: Usar tipos específicos para callbacks
type OnSuccess<T> = (data: T) => void;
type OnError = (error: Error) => void;

function cargarDatos<T>(
  onSuccess: OnSuccess<T>,
  onError: OnError
): void {
  // ...
}

export type { 
  OperacionMatematica, 
  Callback, 
  Usuario, 
  ResultadoValidacion,
  ApiResponse 
};
