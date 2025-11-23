import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState
} from 'react';

export interface Task {
  id: string;
  title: string;
  photoUri: string;
  latitude: number;
  longitude: number;
  completed: boolean;
  createdAt: number;
  userId: string;
}

interface TaskContextType {
  tasks: Task[];
  createTask: (title: string, photoUri: string, latitude: number, longitude: number) => void;
  completeTask: (id: string) => void;
  deleteTask: (id: string) => void;
  userId: string | null;
  setUserId: (id: string | null) => void;
}

const defaultContextValue: TaskContextType = {
  tasks: [],
  createTask: () => { },
  completeTask: () => { },
  deleteTask: () => { },
  userId: null,
  setUserId: () => { },
};

const TaskContext = createContext<TaskContextType>(defaultContextValue);
const TASK_STORAGE_KEY = '@TaskEvidenceApp:tasks';
const USER_ID_STORAGE_KEY = '@TaskEvidenceApp:userId';

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [_allTasks, setAllTasks] = useState<Task[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadState = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem(TASK_STORAGE_KEY);
        if (storedTasks) {
          setAllTasks(JSON.parse(storedTasks));
        }

        const storedUserId = await AsyncStorage.getItem(USER_ID_STORAGE_KEY);
        if (storedUserId) {
          setUserId(storedUserId);
        }

      } catch (e) {
        console.error("Failed to load state from storage", e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadState();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(_allTasks))
        .catch(e => console.error("Failed to save all tasks to storage", e));
    }
  }, [_allTasks, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      if (userId) {
        AsyncStorage.setItem(USER_ID_STORAGE_KEY, userId)
          .catch(e => console.error("Failed to save userId to storage", e));
      } else {
        AsyncStorage.removeItem(USER_ID_STORAGE_KEY);
      }
    }
  }, [userId, isLoaded]);

  useEffect(() => {
    if (userId) {
      const userSpecificTasks = _allTasks.filter(task => task.userId === userId);
      setTasks(userSpecificTasks);
    } else {
      setTasks([]);
    }
  }, [_allTasks, userId]);

  const createTask = (title: string, photoUri: string, latitude: number, longitude: number) => {
    if (!userId) {
      console.error("No se puede crear la tarea: userId no está definido.");
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title,
      photoUri,
      latitude,
      longitude,
      completed: false,
      createdAt: Date.now(),
      userId: userId,
    };

    setAllTasks(prevAllTasks => [...prevAllTasks, newTask]);
  };

  const completeTask = (id: string) => {
    setAllTasks(prevAllTasks =>
      prevAllTasks.map(task =>
        task.id === id ? { ...task, completed: true } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setAllTasks(prevAllTasks => prevAllTasks.filter(task => task.id !== id));
  };

  const contextValue: TaskContextType = {
    tasks,
    createTask,
    completeTask,
    deleteTask,
    userId,
    setUserId,
  };

  if (!isLoaded) {
    return (
      <TaskContext.Provider value={defaultContextValue}>
        {children}
      </TaskContext.Provider>
    );
  }

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  return useContext(TaskContext);
};