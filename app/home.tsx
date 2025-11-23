import { AntDesign } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Alert, FlatList, Image, StyleSheet, Text, TextStyle, TouchableOpacity, useColorScheme, View } from 'react-native';
import { Task, useTasks } from '../src/context/TaskContext';

export default function HomeScreen() {
  const { tasks, completeTask, deleteTask, userId } = useTasks();
  const isDark = useColorScheme() === 'dark';

  const theme = {
    textColor: isDark ? '#EAEAEA' : '#333333',
    cardBackground: isDark ? '#1F1F1F' : '#FFFFFF',
    backgroundColor: isDark ? '#121212' : '#F0F0F0',
    iconColor: isDark ? '#FFFFFF' : '#007AFF',
    completedText: isDark ? '#66BB6A' : '#4CAF50',
    pendingText: isDark ? '#FF8A65' : '#FF9800',
  };

  const confirmDelete = (task: Task) => {
    Alert.alert(
      "Confirmar Eliminación",
      `¿Eliminar tarea "${task.title}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Eliminar", onPress: () => deleteTask(task.id), style: "destructive" }
      ]
    );
  };

  const renderItem = ({ item }: { item: Task }) => {
    const taskTextStyle: TextStyle = {
      color: theme.textColor,
      textDecorationLine: item.completed ? 'line-through' : 'none',
    };
    const statusTextStyle: TextStyle = {
      color: item.completed ? theme.completedText : theme.pendingText,
    };

    return (
      <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
        <View style={styles.cardHeader}>
          <View style={styles.titleContainer}>
            <Text style={taskTextStyle}>{item.title}</Text>
            <Text style={statusTextStyle}>{item.completed ? 'Completada' : 'Pendiente'}</Text>
          </View>
          <View style={styles.actionsContainer}>
            {!item.completed && (
              <TouchableOpacity onPress={() => completeTask(item.id)} style={[styles.actionButton, styles.completeButton]}>
                <AntDesign name="check-circle" size={24} color="#FFF" />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={() => confirmDelete(item)} style={[styles.actionButton, styles.deleteButton]}>
              <AntDesign name="delete" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>
        <Image source={{ uri: item.photoUri }} style={styles.taskImage} />
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <AntDesign name="environment" size={14} color={theme.iconColor} style={{ marginRight: 4 }} />
            <Text style={{ color: theme.textColor, fontSize: 12 }}>{`Lat: ${item.latitude.toFixed(4)}, Lon: ${item.longitude.toFixed(4)}`}</Text>
          </View>
          <View style={styles.detailRow}>
            <AntDesign name="clock-circle" size={14} color={theme.iconColor} style={{ marginRight: 4 }} />
            <Text style={{ color: theme.textColor, fontSize: 12 }}>{`Creada: ${new Date(item.createdAt).toLocaleDateString()}`}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{ ...styles.container, backgroundColor: theme.backgroundColor }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Text style={{ ...styles.pageTitle, color: theme.textColor }}>Mis Tareas</Text>
      {userId && <Text style={{ ...styles.userInfo, color: theme.textColor }}>Usuario: {userId}</Text>}
      <Link href="/create-task" asChild>
        <TouchableOpacity style={{ ...styles.addButton, backgroundColor: theme.iconColor }}>
          <AntDesign name="plus" size={30} color="#FFF" />
        </TouchableOpacity>
      </Link>
      {tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <AntDesign name="inbox" size={50} color={theme.pendingText} />
          <Text style={{ color: theme.textColor, fontSize: 18, textAlign: 'center' }}>No tienes tareas pendientes.</Text>
        </View>
      ) : (
        <FlatList data={tasks.sort((a,b)=> (b.createdAt||0)-(a.createdAt||0))} renderItem={renderItem} keyExtractor={item => item.id} contentContainerStyle={styles.listContent} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  pageTitle: { fontSize: 28, fontWeight: '700', paddingHorizontal: 20, marginBottom: 10 },
  userInfo: { fontSize: 14, fontWeight: '500', paddingHorizontal: 20, marginBottom: 15, opacity: 0.7 },
  listContent: { paddingHorizontal: 15, paddingBottom: 100 },
  card: { borderRadius: 12, padding: 15, marginBottom: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  titleContainer: { flex: 1, marginRight: 10 },
  actionsContainer: { flexDirection: 'row', alignItems: 'center' },
  actionButton: { padding: 8, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  completeButton: { backgroundColor: '#4CAF50' },
  deleteButton: { backgroundColor: '#F44336' },
  taskImage: { width: '100%', height: 180, borderRadius: 8, marginBottom: 10, resizeMode: 'cover', backgroundColor: '#E0E0E0' },
  detailsContainer: { marginTop: 5 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40, minHeight: 300 },
  addButton: { position: 'absolute', bottom: 30, right: 30, width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', zIndex: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 6 },
});