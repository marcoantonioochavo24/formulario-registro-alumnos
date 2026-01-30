# Formulario de Registro de Alumnos y Familiares

**Autor:** Marco Antonio Ochavo Fernández  
**Módulo:** DWEC - Desarrollo Web en Entorno Cliente  
**Práctica:** RA5 - AEE Formulario de Registro

## Descripción

Aplicación web para el registro de alumnos con sus familiares asociados. Implementa validación en tiempo real, carga dinámica de datos desde JSON, patrón Builder y uso de Prototypes en JavaScript.

## Tecnologías Utilizadas

- **HTML5** - Estructura del formulario
- **CSS3** - Estilos personalizados
- **JavaScript ES6** - Lógica de la aplicación
- **Bootstrap 5.3** - Framework CSS para diseño responsivo
- **JSON** - Almacenamiento de datos para desplegables

## Estructura del Proyecto

```
RA5_Formulario_Registro/
├── index.html              # Página principal del formulario
├── datos.json              # Datos para desplegables
├── css/
│   └── estilos.css        # Estilos personalizados
├── js/
│   ├── alumno.js          # Clase Alumno (Prototype) y Builder
│   ├── validaciones.js    # Funciones de validación y regex
│   ├── cargarDatos.js     # Carga dinámica desde JSON
│   └── formulario.js      # Lógica principal y eventos
└── README.md              # Este archivo
```

## Funcionalidades

### Secciones del Formulario

1. **Datos del Alumno**
   - Nombre y apellidos
   - NIF con validación automática
   - Lengua materna
   - Idiomas conocidos (multiselección)

2. **Familiares Asociados** (mínimo 1)
   - Añadir/eliminar familiares dinámicamente
   - Datos completos de cada familiar
   - Validación individual

3. **Dirección Actual**
   - Selección en cascada: País → Ciudad → Población
   - Dirección completa y código postal

4. **Datos Académicos**
   - Colegio de procedencia
   - Niveles de estudio
   - Idiomas estudiados

5. **Información Médica** (opcional)
   - Alergias
   - Medicación actual

### Características Técnicas

* **Validación en tiempo real** con eventos blur y change  
* **Validación NIF** con letra correcta (algoritmo módulo 23)  
* **Código postal** formato 5 dígitos  
* **Carga dinámica** de todos los desplegables desde JSON  
* **Patrón Builder** para construcción del objeto Alumno  
* **Prototype** para definir la clase Alumno y sus métodos  
* **Modal Bootstrap** con resumen completo de datos  
* **Diseño responsivo** para móvil y escritorio  
* **Gestión de eventos** (click, submit, blur, change)  
* **Expresiones regulares** para validación de formatos  

## Cómo Ejecutar

### Opción 1: Directamente en el navegador

1. Descarga o clona el repositorio
2. Abre el archivo `index.html` en tu navegador
3. ¡Listo! El formulario ya está funcionando

### Opción 2: Con servidor local (recomendado)

Si usas VS Code con Live Server:

```bash
# Instala Live Server si no lo tienes
code --install-extension ritwickdey.viveserver

# Abre el proyecto y haz click derecho en index.html
# Selecciona "Open with Live Server"
```

O con Python:

```bash
# Python 3
python -m http.server 8000

# Abre http://localhost:8000 en tu navegador
```

## Uso del Formulario

1. **Rellena los datos del alumno** (todos obligatorios)
2. **Completa los datos del primer familiar** (obligatorio)
3. **Añade más familiares** si es necesario con el botón verde
4. **Selecciona país, ciudad y población** en orden (cascada)
5. **Completa dirección y datos académicos**
6. **Añade información médica** si lo deseas (opcional)
7. **Haz click en "Enviar Registro"**
8. **Revisa el resumen** en el modal que aparece
9. **Confirma** o vuelve a editar

## Validaciones Implementadas

- **NIF:** 8 dígitos + letra correcta (ej: 12345678Z)
- **Código Postal:** 5 dígitos numéricos
- **Campos obligatorios:** No pueden estar vacíos
- **Selects:** Debe haber una opción seleccionada
- **Multiselect:** Al menos una opción seleccionada
- **Familiares:** Mínimo 1 familiar obligatorio

## Patrón de Diseño

### Builder Pattern

El patrón Builder se usa para construir el objeto Alumno paso a paso:

```javascript
const builder = new AlumnoBuilder();
builder.setDatosPersonales(nombre, apellidos, nif, lengua, idiomas)
       .agregarFamiliar(familiar)
       .setDireccion(direccion)
       .setDatosAcademicos(datos)
       .setInfoMedica(info);

const alumno = builder.build();
```

### Prototype Pattern

La clase Alumno usa prototypes para definir sus métodos:

```javascript
function Alumno(nombre, apellidos, nif, lenguaMaterna, idiomas) {
    // propiedades
}

Alumno.prototype.agregarFamiliar = function(familiar) { ... }
Alumno.prototype.setDireccion = function(direccion) { ... }
```

## Criterios de Evaluación Cumplidos

* a) Captura de eventos producidos  
* b) Gestión de eventos en JavaScript  
* c) Tipos de eventos diferenciados  
* d) Código que captura y utiliza eventos  
* e) Gestión de formularios web  
* f) Validación de formularios con eventos  
* g) Expresiones regulares para validación  
* h) Código probado y documentado  

## Solución de Problemas

### Los desplegables no cargan

- Asegúrate de que `datos.json` está en la raíz del proyecto
- Abre la consola del navegador (F12) y busca errores
- Comprueba que estás usando un servidor (no file://)

### La validación del NIF falla

- El formato debe ser: 8 números + letra mayúscula
- Ejemplo válido: 12345678Z
- La letra se calcula automáticamente según el número

### El modal no se muestra

- Verifica que Bootstrap JS está cargado correctamente
- Comprueba la consola por errores de JavaScript

## Autor

Marco Antonio Ochavo Fernández  
Desarrollo de Aplicaciones Multiplataforma/Web  
Módulo: DWEC

## Licencia

Este proyecto es parte de una práctica académica.

---

**Nota:** Todos los datos de ejemplo en el archivo JSON son ficticios y con fines educativos.
