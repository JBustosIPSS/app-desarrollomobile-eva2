import { Camera, CameraView } from 'expo-camera';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Button, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';
import { useTasks } from '../src/context/TaskContext';

export default function CreateTaskScreen() {
    const { createTask } = useTasks();
    const [title, setTitle] = useState('');
    const [photoUri, setPhotoUri] = useState<string | null>(null);
    const [location, setLocation] = useState<{ latitude: number, longitude: number } | null>(null);
    const [locationLoading, setLocationLoading] = useState(false);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [hasLocationPermission, setHasLocationPermission] = useState<boolean | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const theme = {
        textColor: isDark ? '#EAEAEA' : '#333333',
        inputBackground: isDark ? '#2B2B2B' : '#F7F7F7',
        inputBorderColor: isDark ? '#444444' : '#CCCCCC',
        buttonColor: isDark ? '#4A90E2' : '#007AFF',
        cardBackground: isDark ? '#1F1F1F' : '#FFFFFF',
        backgroundColor: isDark ? '#121212' : '#F0F0F0',
    };
    const cameraRef = useRef<CameraView | null>(null);

    useEffect(() => {
        (async () => {
            const cameraStatus = await Camera.requestCameraPermissionsAsync();
            setHasCameraPermission(cameraStatus.status === 'granted');
            const locationStatus = await Location.requestForegroundPermissionsAsync();
            setHasLocationPermission(locationStatus.status === 'granted');
        })();
    }, []);

    const getLocation = async () => {
        if (!hasLocationPermission) {
            Alert.alert('Permiso Denegado', 'Necesitamos permiso de localización para marcar la tarea.');
            return;
        }

        setLocationLoading(true);
        try {
            const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
            setLocation({
                latitude: loc.coords.latitude,
                longitude: loc.coords.longitude,
            });
            Alert.alert('Ubicación Obtenida', `Lat: ${loc.coords.latitude.toFixed(4)}, Lon: ${loc.coords.longitude.toFixed(4)}`);
        } catch (e) {
            Alert.alert('Error de Localización', 'No pudimos obtener la ubicación actual.');
        } finally {
            setLocationLoading(false);
        }
    };

    const takePhoto = async () => {
        if (cameraRef.current) {
            const options = { quality: 0.5, base64: false };
            const newPhoto = await cameraRef.current.takePictureAsync(options);
            setPhotoUri(newPhoto.uri);
        }
    };

    const savePhotoPermanently = async (tempUri: string): Promise<string> => {
        return tempUri;
    };

    const handleSubmit = async () => {
        if (!title || !photoUri || !location) {
            Alert.alert('Campos Incompletos', 'Asegúrate de ingresar un título, tomar una foto y obtener la ubicación.');
            return;
        }
        setIsSaving(true);
        try {
            const permanentPhotoUri = await savePhotoPermanently(photoUri);
            createTask(
                title,
                permanentPhotoUri,
                location.latitude,
                location.longitude
            );
            router.replace('/home');
        } catch (e) {
            console.error('Error al crear la tarea:', e instanceof Error ? e.message : 'Error desconocido al guardar.');
            Alert.alert('Error', 'Hubo un error al guardar la tarea. Intenta de nuevo.');
        } finally {
            setIsSaving(false);
        }
    };

    if (hasCameraPermission === null || hasLocationPermission === null) {
        return (
            <View style={[styles.container, styles.center, { backgroundColor: theme.backgroundColor }]}>
                <ActivityIndicator size="large" color={theme.textColor} />
                <Text style={{ color: theme.textColor, marginTop: 10 }}>Solicitando permisos...</Text>
            </View>
        );
    }

    if (hasCameraPermission === false) {
        return (
            <View style={[styles.container, styles.center, { backgroundColor: theme.backgroundColor }]}>
                <Text style={{ color: theme.textColor }}>Acceso a la cámara denegado.</Text>
            </View>
        );
    }

    if (!photoUri) {
        return (
            <View style={styles.cameraContainer}>
                <CameraView
                    style={styles.camera}
                    facing="back"
                    ref={cameraRef}
                >
                    <View style={styles.cameraButtonContainer}>
                        <TouchableOpacity
                            style={[styles.cameraButton, { backgroundColor: theme.buttonColor }]}
                            onPress={takePhoto}
                            disabled={isSaving}
                        >
                            <Text style={styles.cameraButtonText}>📸 Tomar Foto</Text>
                        </TouchableOpacity>
                    </View>
                </CameraView>
            </View>
        );
    }
    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
            <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
                <Text style={[styles.title, { color: theme.textColor }]}>Guardar Tarea</Text>
                <Text style={[styles.label, { color: theme.textColor }]}>Título</Text>
                <TextInput
                    style={[styles.input, {
                        backgroundColor: theme.inputBackground,
                        borderColor: theme.inputBorderColor,
                        color: theme.textColor
                    }]}
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Ej: Comprar leche"
                    placeholderTextColor={isDark ? '#888' : '#AAA'}
                    editable={!isSaving}
                />
                <Text style={[styles.label, { color: theme.textColor, marginTop: 15 }]}>Foto de la Tarea</Text>
                <View style={styles.photoPreviewContainer}>
                    <Image source={{ uri: photoUri }} style={styles.photoPreview} />
                    <Button
                        title="Cambiar Foto"
                        onPress={() => setPhotoUri(null)}
                        color="#FF6347"
                        disabled={isSaving}
                    />
                </View>
                <Text style={[styles.label, { color: theme.textColor, marginTop: 15 }]}>Localización</Text>
                <View style={styles.locationContainer}>
                    <Text style={[styles.locationText, { color: theme.textColor }]}>
                        {location
                            ? `Lat: ${location.latitude.toFixed(4)}, Lon: ${location.longitude.toFixed(4)}`
                            : 'Ubicación no marcada'}
                    </Text>
                    <Button
                        title={locationLoading ? 'Obteniendo...' : 'Marcar Ubicación'}
                        onPress={getLocation}
                        disabled={locationLoading || isSaving}
                        color={theme.buttonColor}
                    />
                </View>
                <View style={styles.submitButtonContainer}>
                    <Button
                        title={isSaving ? 'Guardando...' : 'Crear Tarea'}
                        onPress={handleSubmit}
                        disabled={!title || !photoUri || !location || isSaving}
                        color={theme.buttonColor}
                    />
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        margin: 20,
        padding: 20,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        padding: 12,
        borderRadius: 8,
        fontSize: 16,
        minHeight: 50,
    },
    cameraContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#000',
    },
    camera: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    cameraButtonContainer: {
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: 20,
        alignItems: 'center',
    },
    cameraButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 5,
        borderColor: 'rgba(255,255,255,0.7)',
    },
    cameraButtonText: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    photoPreviewContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    photoPreview: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginBottom: 10,
        resizeMode: 'cover',
    },
    locationContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        marginBottom: 20,
        paddingHorizontal: 5,
    },
    locationText: {
        flex: 1,
        marginRight: 10,
        fontSize: 14,
        fontWeight: '500',
    },
    submitButtonContainer: {
        marginTop: 20,
    }
});