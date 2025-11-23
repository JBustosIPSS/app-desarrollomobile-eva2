# PROYECTO EVALUACIÓN 2 - DESARROLLO DE APLIACIONES MÓVILES
 JAVIERA BUSTOS VILLARROEL

# Proyecto
Este es un proyecto de Expo desarrollado en React Native con Typescript. 

Instrucciones para empezar:

Instalar las dependencias
npm install

Iniciar la aplicación
npm run start

# Informe de funcionalidades.

El presente documento describe las funcionalidades clave y la arquitectura de la aplicación móvil enfocada en la gestión de tareas asociadas a una ubicación y evidencia fotográfica, utilizando React Native con persistencia local.

## Resumen de Funcionalidades.

La aplicación permite a un usuario realizar:
- Iniciar Sesión con credenciales fijas (admin/1234, test/0987).
- Permite crear tareas que incluyen título, fotografía y datos de geolocalización.
- Permite gestionar las tareas, su estado inicial es pendiente, pero puede marcarlas como completadas o eliminarlas.
- Aislamiento de datos entre usuarios, es decir, se garantiza que cada usuario solo visualice y gestione las tareas que ha creado.

# Componentes y arquitectura.

## Lógica de autenticación (app/components/LoginScreen.tsx).
Este componente maneja el flujo de acceso mediante una validación fija (credenciales fijas en el código). Además se encarga de:
- Manejar los errores, mostrando un mensaje de error en la interfaz si las credenciales son incorrectas.
- Gestión de estado: En caso de una autenticación exitosa, se llama a setUserId(username) del TaskContext para establecer el ID del usuario de forma global, lo cual activa el filtrado de tareas sin necesidad de pasar datos por navegación.
- Como utiliza router.replace('/home') para dirigirse a la pantalla principal, se reemplaza la ruta de login en el historial.

## Flujo de navegación.
La navegación es fluida a lo largo de la aplicación:
Inicio -> Login: router.push('/login') lleva al usuario al formulario de autenticación.
Login -> Home: router.replace('/home'), donde el username se obtiene directamente del contexto.
Home -> Create-task: router.push('/create-task') cuando el usuario quiere crear una nueva tarea es redirigido.

## Gestión de tareas (src/context/TaskContext.tsx).
El contexto se encarga de la lógica de multi usuarios y la persistencia de datos:
- Mantiene una lista completa de todas las tareas creadas en AsyncStorage (_allTasks).
- Un useEffect filtra la lista _allTasks para crear el estado tasks (la lista visible), el cual solo incluye aquellas tareas donde task.userId coincide con el userId activo.
- Garantiza que cada nueva tarea se registre con el userId actual.
- Tanto la lista de tareas (_allTasks) como el ID del último usuario activo (userId) se guardan en AsyncStorage para mantener la sesión y los datos.

## Componente de dashboard (app/home.tsx).
Esta pestaña es el panel principal de control del usuario autenticado:
- Obtiene el userId directamente del contexto y lo muestra en la parte superior (Usuario Activo: {userId}).
- Muestra la lista tareas ya filtrada por el contexto.
- Toda tarea creada tiene por defecto el estado de pendiente.
- Permite realizar las funciones para marcar tareas como completadas (completeTask) o eliminarlas (deleteTask).

## Creación de tareas (app/create-task.tsx).
Este componente se enfoca en la captura de fotografía y localización:
- Se solicitan y gestionan los permisos de cámara y geolocalización.
- Permite tomar una foto (expo-camera) y obtener la ubicación precisa (expo-location).
- Utiliza el createTask del contexto, enviando el título, la URI de la foto y las coordenadas, lo que resulta en el almacenamiento de la tarea asociada al userId activo.

# Uso de IA
Se utilizó Gemini para resolver errores de compilación.