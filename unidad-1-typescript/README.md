# Proyecto Unidad 1 - Fundamentos de TypeScript

**Universidad Champagnat**  
**Asignatura:** Frontend Avanzado  
**Docente:** Prof. Chiro  
**Año:** 2024

---

## 📋 Contenido del Proyecto

Este proyecto contiene **todos** los materiales necesarios para la Unidad 1 de Frontend Avanzado:

### 📚 Materiales Pedagógicos

1. **Actividad Cerrada** (`U1-Actividad-Cerrada.md`)
   - 15 preguntas autocorregibles
   - Retroalimentación completa
   - Evaluación formativa

2. **Actividad Integradora Final** (`U1-Actividad-Integradora-Final.md`)
   - Trabajo Práctico evaluativo
   - Sistema de Gestión de Biblioteca
   - Rúbrica detallada

3. **Actividades de Microclases** (4 archivos)
   - `U1-MC1-Actividad-Practica.md` - Tipos Básicos
   - `U1-MC2-Actividad-Practica.md` - Interfaces y Types
   - `U1-MC3-Actividad-Practica.md` - Union y Literal Types
   - `U1-MC4-Actividad-Practica.md` - Funciones

### 💻 Código TypeScript

4. **Ejemplos Completos** (4 archivos + 1 índice)
   - `01-tipos-basicos.ts` - Primitivos, arrays, tuplas, objetos
   - `02-objetos-interfaces.ts` - Interfaces, type aliases, extensión
   - `03-union-literal-types.ts` - Unions, literals, discriminated unions
   - `04-funciones.ts` - Tipado de funciones, genéricos
   - `index.ts` - Ejemplos de uso integrados

5. **Configuración del Proyecto**
   - `package.json` - Dependencias y scripts
   - `tsconfig.json` - Configuración de TypeScript
   - `README.md` - Este archivo

---

## 🚀 Instalación y Uso

### Pre-requisitos

- Node.js 18 o superior
- npm o yarn
- VS Code (recomendado)

### Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Compilar TypeScript
npm run build

# 3. Ejecutar ejemplos
npm run dev
```

### Scripts Disponibles

```bash
npm run build    # Compila TypeScript a JavaScript
npm run dev      # Ejecuta index.ts con ts-node
npm run watch    # Compila en modo watch
npm run clean    # Limpia carpeta dist
npm start        # Ejecuta JavaScript compilado
```

---

## 📖 Guía de Uso para Estudiantes

### Orden de Estudio Recomendado

#### Semana 1: Tipos Básicos
1. Estudiar `01-tipos-basicos.ts`
2. Realizar `U1-MC1-Actividad-Practica.md`
3. Practicar creando tus propios ejemplos

#### Semana 2: Interfaces
1. Estudiar `02-objetos-interfaces.ts`
2. Realizar `U1-MC2-Actividad-Practica.md`
3. Practicar con proyectos personales

#### Semana 3: Union Types
1. Estudiar `03-union-literal-types.ts`
2. Realizar `U1-MC3-Actividad-Practica.md`
3. Modelar estados de tu propia aplicación

#### Semana 4: Funciones
1. Estudiar `04-funciones.ts`
2. Realizar `U1-MC4-Actividad-Practica.md`
3. Preparar el TP Integrador

### Evaluaciones

- **Formativa:** `U1-Actividad-Cerrada.md` (autocorregible, 15 preguntas)
- **Sumativa:** `U1-Actividad-Integradora-Final.md` (TP completo)

---

## 🎓 Guía de Uso para Docentes

### Planificación Sugerida

| Semana | Microclase | Actividad Práctica | Evaluación |
|--------|-----------|-------------------|------------|
| 1 | Tipos Básicos | MC1 | - |
| 2 | Interfaces | MC2 | Actividad Cerrada |
| 3 | Union Types | MC3 | - |
| 4 | Funciones | MC4 | TP Integrador |

### Materiales para Cada Clase

Cada microclase incluye:
- ✅ Ejercicios progresivos (simple → complejo)
- ✅ Soluciones completas (ocultas en detalles)
- ✅ Ejercicio integrador BONUS
- ✅ Criterios de autoevaluación
- ✅ Tiempo estimado: 45 minutos

### Evaluaciones Incluidas

1. **Actividad Cerrada** (30 min)
   - Autocorregible
   - Para usar después de Microclase 2
   - Verifica comprensión de conceptos

2. **TP Integrador** (2 semanas)
   - Sistema de Biblioteca completo
   - Aplica TODOS los conceptos
   - Rúbrica de 100 puntos incluida

---

## 📁 Estructura del Proyecto

```
unidad-1-typescript/
│
├── README.md                              # Este archivo
├── package.json                           # Dependencias y scripts
├── tsconfig.json                          # Configuración TypeScript
│
├── Materiales Pedagógicos/
│   ├── U1-Actividad-Cerrada.md
│   ├── U1-Actividad-Integradora-Final.md
│   ├── U1-MC1-Actividad-Practica.md
│   ├── U1-MC2-Actividad-Practica.md
│   ├── U1-MC3-Actividad-Practica.md
│   └── U1-MC4-Actividad-Practica.md
│
└── Código TypeScript/
    ├── 01-tipos-basicos.ts
    ├── 02-objetos-interfaces.ts
    ├── 03-union-literal-types.ts
    ├── 04-funciones.ts
    └── index.ts
```

---

## ✅ Checklist de Completitud

### Para Estudiantes

- [ ] Leí todos los archivos TypeScript
- [ ] Completé las 4 actividades de microclase
- [ ] Realicé la Actividad Cerrada
- [ ] Empecé el TP Integrador
- [ ] Practiqué con ejemplos propios
- [ ] Consulté dudas con el docente

### Para Docentes

- [ ] Revisé todos los materiales
- [ ] Planifiqué las 4 microclases
- [ ] Configuré fechas de entrega
- [ ] Subí actividades al campus
- [ ] Preparé rúbricas de evaluación
- [ ] Establecí horarios de consulta

---

## 🎯 Objetivos de Aprendizaje

Al completar esta unidad, los estudiantes serán capaces de:

1. ✅ **Aplicar tipos básicos** de TypeScript (string, number, boolean, arrays, tuplas)
2. ✅ **Crear interfaces y type aliases** reutilizables
3. ✅ **Usar union y literal types** para modelar estados
4. ✅ **Tipar funciones** correctamente (parámetros, retornos, opcionales)
5. ✅ **Implementar discriminated unions** para casos complejos
6. ✅ **Aplicar buenas prácticas** de TypeScript
7. ✅ **Desarrollar proyectos** con código type-safe

---

## 📚 Recursos Adicionales

### Documentación Oficial
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [TS Config Reference](https://www.typescriptlang.org/tsconfig)

### Herramientas
- [VS Code](https://code.visualstudio.com/) - Editor recomendado
- [TypeScript Extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode.vscode-typescript-next)

### Comunidad
- [TypeScript GitHub](https://github.com/microsoft/TypeScript)
- [Stack Overflow - Tag: typescript](https://stackoverflow.com/questions/tagged/typescript)

---

## 🤝 Contribuciones

Este material es de código abierto para uso educativo.

**Para reportar errores:**
1. Documentar el error encontrado
2. Incluir número de línea y archivo
3. Sugerir corrección si es posible

**Para mejorar el material:**
1. Proponer nuevos ejemplos
2. Sugerir ejercicios adicionales
3. Compartir casos de uso reales

---

## 📝 Notas Importantes

### Para Estudiantes

- ⏰ **Tiempo estimado total:** 20-25 horas para completar toda la unidad
- 📖 **Lectura:** 4-6 horas
- 💻 **Práctica:** 12-15 horas
- 📝 **TP Integrador:** 4-6 horas

### Para Docentes

- 📊 **Evaluación formativa:** Actividad Cerrada (autocorregible)
- 📊 **Evaluación sumativa:** TP Integrador (requiere corrección manual)
- ⏱️ **Carga horaria:** 16 horas de clase + 8-10 horas trabajo autónomo
- 🎓 **Aprobación:** 60% (60/100 puntos)

---

## 📧 Contacto

**Docente:** Prof. Chiro  
**Institución:** Universidad Champagnat  
**Materia:** Frontend Avanzado - Tecnicatura en Desarrollo de Software  
**Email:** [email del docente]  
**Horario de consulta:** [completar]

---

## 📄 Licencia

Este material es de uso educativo para la Universidad Champagnat.  
**Año:** 2024  
**Versión:** 1.0

---

**✨ ¡Éxito en tu aprendizaje de TypeScript! ✨**

*TypeScript no es más difícil que JavaScript, solo es más explícito. Y esa explicitud es lo que lo hace poderoso.*

---

**Universidad Champagnat** | **Frontend Avanzado** | **Unidad 1** | **2024**
