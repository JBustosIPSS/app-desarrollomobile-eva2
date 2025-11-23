import { Stack } from 'expo-router';
import { TaskProvider } from '../src/context/TaskContext';

export default function RootLayout() {
  return (
    <TaskProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Bienvenida' }} />
        <Stack.Screen name="login/index" options={{ title: 'Iniciar Sesión' }} />
        <Stack.Screen name="home" options={{ title: 'Mis Tareas' }} />
        <Stack.Screen name="create-task" options={{ title: 'Nueva Tarea' }} />
      </Stack>
    </TaskProvider>
  );
}