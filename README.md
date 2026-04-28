# Repositorio para clases de React

El repositorio está dividido en carpetas:
- La carpeta proyecto-inicial-html-css es donde está el código que fuimos haciendo durante las clases de HTML y CSS.
- La carpeta react-proyect contiene el proyecto de react terminado, migrando el proyecto inicial desde un simple HTML y CSS a React
- La carpeta backend tiene un proyecto de node que consiste en un servidor web simple que sirve noticias alojadas en memoria

La idea es que vayan siguiendo el video y entendiendo los conceptos. Luego, pueden por su propia cuenta iniciar un proyecto en React y aplicar lo aprendido, tanto migrando por su cuenta el sitio de noticias, o realizando cualquier otra página a modo de práctica. También pueden empezar a plantear su proyecto de frontend para la parte de regularidad, planteando las principales pantallas, la navegación y algunas páginas con datos hardcodeados para empezar.

La idea es que el ejercicio sirva de disparador para consultas en clase o en clases de consulta.

Les dejo además el link a la sección de Learn de react para que de ser necesario puedan profundizar los conceptos que tocamos en los videos:
https://react.dev/learn

## Videos
### Clase 1: 
React - Conceptos generales
Inicialización de proyecto
Render function
Componentes
useState
Parametrización de componentes

https://youtu.be/dhwy8OoDzgE


### Clase 2:
useEffect
Llamada a servicios externos asíncronos
Llamada a API Rest

https://youtu.be/mzBJLij6tPI

### Clase 3:
React Router
Creación de rutas y asociación a componentes
Uso de layouts

https://youtu.be/I04npaA40Nw


## Instrucciones para levantar el backend
1. Moverse dentro del directorio de backend en la consola
2. Ejecutar pnpm install (o npm install, el que usen) para instalar las dependencias
3. Levantar el servidor con pnpm run start:dev (npm run start:dev)

Van a ver en consola el mensaje "Server running on port 3000"
Deberían tener libre ese puerto para que funcione, o entrar al código y cambiarle el puerto

## Instrucciones para levantar el frontend terminado
1. Moverse dentro del directorio react-proyect en la consola
2. Ejecutar pnpm install (npm install) para instalar las dependencias
3. Ejecutar pnpm run dev (npm run dev)
4. Dirigirse a la URL que nos marca la consola