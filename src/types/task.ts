export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  photoUri: string;
  latitude: number;
  longitude: number;
  isCompleted: boolean;
  createdAt: string;
}