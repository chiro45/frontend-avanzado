/**
 * UNIDAD 1: UNION TYPES Y LITERAL TYPES
 * 
 * Este archivo cubre:
 * - Union types (tipos unión)
 * - Literal types (tipos literales)
 * - Type guards para discriminar unions
 * - Patrones comunes con unions
 */

// ============================================
// 1. LITERAL TYPES
// ============================================

// Literal type de string
let direccion: "norte" | "sur" | "este" | "oeste";

direccion = "norte"; // ✅ OK
direccion = "sur";   // ✅ OK
// direccion = "arriba"; // ❌ Error: Type '"arriba"' is not assignable

// Literal type de number
let dadoValor: 1 | 2 | 3 | 4 | 5 | 6;

dadoValor = 3; // ✅ OK
// dadoValor = 7; // ❌ Error

// Literal type de boolean (poco común, pero posible)
let confirmado: true;
confirmado = true; // ✅ OK
// confirmado = false; // ❌ Error

// Literal types con const
const PI = 3.14159; // Type literal: 3.14159 (no solo number)
const NOMBRE_APP = "MiApp"; // Type literal: "MiApp" (no solo string)

// ============================================
// 2. UNION TYPES BÁSICOS
// ============================================

// Union type simple
let id: number | string;

id = 123;     // ✅ OK
id = "ABC123"; // ✅ OK
// id = true;  // ❌ Error

// Union type con null/undefined
let resultado: string | null;

resultado = "éxito";
resultado = null;
// resultado = undefined; // ❌ Error (undefined no está en la union)

// Union type más complejo
let valor: string | number | boolean | null;

valor = "texto";
valor = 42;
valor = true;
valor = null;

// ============================================
// 3. TYPE ALIASES CON LITERAL TYPES
// ============================================

// Estados de una tarea
type EstadoTarea = "pendiente" | "en_progreso" | "completada" | "cancelada";

type Tarea = {
  id: number;
  titulo: string;
  estado: EstadoTarea;
};

const tarea1: Tarea = {
  id: 1,
  titulo: "Revisar código",
  estado: "en_progreso"
};

// Función que solo acepta estados válidos
function cambiarEstado(tarea: Tarea, nuevoEstado: EstadoTarea): void {
  tarea.estado = nuevoEstado;
}

cambiarEstado(tarea1, "completada"); // ✅ OK
// cambiarEstado(tarea1, "en pausa"); // ❌ Error

// ============================================
// 4. UNION TYPES CON OBJETOS
// ============================================

type RespuestaExito = {
  tipo: "exito";
  data: unknown;
  timestamp: string;
};

type RespuestaError = {
  tipo: "error";
  mensaje: string;
  codigo: number;
};

// Union de tipos de objetos
type Respuesta = RespuestaExito | RespuestaError;

function procesarRespuesta(respuesta: Respuesta): void {
  if (respuesta.tipo === "exito") {
    // TypeScript sabe que aquí es RespuestaExito
    console.log("Datos:", respuesta.data);
  } else {
    // TypeScript sabe que aquí es RespuestaError
    console.log("Error:", respuesta.mensaje);
  }
}

// ============================================
// 5. DISCRIMINATED UNIONS (Uniones Discriminadas)
// ============================================

// Muy importante: cada tipo tiene una propiedad común que los discrimina

type Circulo = {
  tipo: "circulo"; // Discriminante
  radio: number;
};

type Rectangulo = {
  tipo: "rectangulo"; // Discriminante
  ancho: number;
  alto: number;
};

type Triangulo = {
  tipo: "triangulo"; // Discriminante
  base: number;
  altura: number;
};

type Forma = Circulo | Rectangulo | Triangulo;

function calcularArea(forma: Forma): number {
  switch (forma.tipo) {
    case "circulo":
      return Math.PI * forma.radio ** 2;
    case "rectangulo":
      return forma.ancho * forma.alto;
    case "triangulo":
      return (forma.base * forma.altura) / 2;
  }
}

const circulo: Circulo = { tipo: "circulo", radio: 5 };
const rectangulo: Rectangulo = { tipo: "rectangulo", ancho: 10, alto: 20 };

console.log(calcularArea(circulo)); // 78.54
console.log(calcularArea(rectangulo)); // 200

// ============================================
// 6. TYPE GUARDS (Guardias de Tipo)
// ============================================

// Type guard con typeof
function procesarValor(valor: string | number): string {
  if (typeof valor === "string") {
    // Aquí TypeScript sabe que valor es string
    return valor.toUpperCase();
  } else {
    // Aquí TypeScript sabe que valor es number
    return valor.toFixed(2);
  }
}

// Type guard con in operator
type Perro = { tipo: "perro"; ladrar: () => void };
type Gato = { tipo: "gato"; maullar: () => void };

type Mascota = Perro | Gato;

function hacerSonido(mascota: Mascota): void {
  if ("ladrar" in mascota) {
    mascota.ladrar();
  } else {
    mascota.maullar();
  }
}

// Type guard personalizado con predicado de tipo
function esNumero(valor: unknown): valor is number {
  return typeof valor === "number";
}

function esString(valor: unknown): valor is string {
  return typeof valor === "string";
}

function procesarDesconocido(valor: unknown): void {
  if (esNumero(valor)) {
    console.log(valor.toFixed(2)); // TypeScript sabe que es number
  } else if (esString(valor)) {
    console.log(valor.toUpperCase()); // TypeScript sabe que es string
  }
}

// ============================================
// 7. EJEMPLOS PRÁCTICOS - SISTEMA DE PAGOS
// ============================================

// Métodos de pago
type MetodoPago = "tarjeta" | "efectivo" | "transferencia" | "criptomoneda";

type PagoTarjeta = {
  metodo: "tarjeta";
  numeroTarjeta: string;
  titular: string;
  vencimiento: string;
  cvv: string;
};

type PagoEfectivo = {
  metodo: "efectivo";
  monto: number;
  recibido: number;
  cambio: number;
};

type PagoTransferencia = {
  metodo: "transferencia";
  cbu: string;
  banco: string;
  referencia: string;
};

type PagoCrypto = {
  metodo: "criptomoneda";
  wallet: string;
  moneda: "BTC" | "ETH" | "USDT";
  transactionHash: string;
};

type Pago = PagoTarjeta | PagoEfectivo | PagoTransferencia | PagoCrypto;

function procesarPago(pago: Pago): string {
  switch (pago.metodo) {
    case "tarjeta":
      return `Pago con tarjeta terminada en ${pago.numeroTarjeta.slice(-4)}`;
    
    case "efectivo":
      return `Pago en efectivo: $${pago.recibido}, cambio: $${pago.cambio}`;
    
    case "transferencia":
      return `Transferencia desde ${pago.banco}, ref: ${pago.referencia}`;
    
    case "criptomoneda":
      return `Pago con ${pago.moneda}: ${pago.transactionHash}`;
  }
}

// ============================================
// 8. EJEMPLOS PRÁCTICOS - EVENTOS DE UI
// ============================================

type EventoClick = {
  tipo: "click";
  x: number;
  y: number;
  boton: "izquierdo" | "derecho" | "centro";
};

type EventoTeclado = {
  tipo: "teclado";
  tecla: string;
  ctrl: boolean;
  shift: boolean;
  alt: boolean;
};

type EventoScroll = {
  tipo: "scroll";
  posicionY: number;
  direccion: "arriba" | "abajo";
};

type EventoUI = EventoClick | EventoTeclado | EventoScroll;

function manejarEvento(evento: EventoUI): void {
  switch (evento.tipo) {
    case "click":
      console.log(`Click en (${evento.x}, ${evento.y}) con botón ${evento.boton}`);
      break;
    
    case "teclado":
      const modificadores = [];
      if (evento.ctrl) modificadores.push("Ctrl");
      if (evento.shift) modificadores.push("Shift");
      if (evento.alt) modificadores.push("Alt");
      
      const mod = modificadores.length > 0 ? modificadores.join("+") + "+" : "";
      console.log(`Tecla presionada: ${mod}${evento.tecla}`);
      break;
    
    case "scroll":
      console.log(`Scroll hacia ${evento.direccion} en posición ${evento.posicionY}`);
      break;
  }
}

// ============================================
// 9. EJEMPLOS PRÁCTICOS - ESTADOS DE CARGA
// ============================================

type EstadoInicial = {
  tipo: "inicial";
};

type EstadoCargando = {
  tipo: "cargando";
  progreso?: number; // Opcional: 0-100
};

type EstadoExito<T> = {
  tipo: "exito";
  data: T;
};

type EstadoError = {
  tipo: "error";
  mensaje: string;
  codigo?: string;
};

type EstadoAsync<T> = 
  | EstadoInicial 
  | EstadoCargando 
  | EstadoExito<T> 
  | EstadoError;

// Uso con datos de usuario
type Usuario = {
  id: number;
  nombre: string;
  email: string;
};

function renderizarEstado(estado: EstadoAsync<Usuario>): string {
  switch (estado.tipo) {
    case "inicial":
      return "Haz click para cargar datos";
    
    case "cargando":
      const progreso = estado.progreso !== undefined 
        ? ` (${estado.progreso}%)` 
        : "";
      return `Cargando${progreso}...`;
    
    case "exito":
      return `Usuario: ${estado.data.nombre} (${estado.data.email})`;
    
    case "error":
      return `Error: ${estado.mensaje}`;
  }
}

// Ejemplos de uso
const inicial: EstadoAsync<Usuario> = { tipo: "inicial" };
const cargando: EstadoAsync<Usuario> = { tipo: "cargando", progreso: 45 };
const exito: EstadoAsync<Usuario> = {
  tipo: "exito",
  data: { id: 1, nombre: "Ana", email: "ana@ejemplo.com" }
};
const error: EstadoAsync<Usuario> = {
  tipo: "error",
  mensaje: "No se pudo conectar al servidor"
};

console.log(renderizarEstado(inicial));   // "Haz click para cargar datos"
console.log(renderizarEstado(cargando));  // "Cargando (45%)..."
console.log(renderizarEstado(exito));     // "Usuario: Ana (ana@ejemplo.com)"
console.log(renderizarEstado(error));     // "Error: No se pudo conectar al servidor"

// ============================================
// 10. NARROWING CON ARRAYS Y TIPOS
// ============================================

type ResultadoBusqueda = string | string[] | null;

function mostrarResultado(resultado: ResultadoBusqueda): void {
  if (resultado === null) {
    console.log("No se encontraron resultados");
  } else if (Array.isArray(resultado)) {
    console.log(`Se encontraron ${resultado.length} resultados`);
    resultado.forEach(r => console.log(`- ${r}`));
  } else {
    console.log(`Resultado único: ${resultado}`);
  }
}

// ============================================
// 11. BUENAS PRÁCTICAS
// ============================================

// ✅ HACER: Usar literal types para valores conocidos
type Rol = "admin" | "usuario" | "invitado";

// ❌ EVITAR: Usar strings genéricos
// type Rol = string; // Muy permisivo

// ✅ HACER: Usar discriminated unions con propiedad común
type Accion = 
  | { tipo: "login"; usuario: string; contraseña: string }
  | { tipo: "logout" }
  | { tipo: "actualizar_perfil"; datos: object };

// ❌ EVITAR: Unions sin discriminante claro
// type Accion = LoginData | LogoutData | UpdateData; // Difícil de discriminar

// ✅ HACER: Exhaustive checking con never
function manejarAccion(accion: Accion): void {
  switch (accion.tipo) {
    case "login":
      // Manejar login
      break;
    case "logout":
      // Manejar logout
      break;
    case "actualizar_perfil":
      // Manejar actualización
      break;
    default:
      // Si agregan un nuevo tipo de acción y olvidan manejarlo,
      // TypeScript dará error aquí
      const _exhaustive: never = accion;
      throw new Error(`Acción no manejada: ${_exhaustive}`);
  }
}

export type { 
  EstadoTarea, 
  Forma, 
  Pago, 
  EventoUI, 
  EstadoAsync,
  MetodoPago,
  Rol
};
