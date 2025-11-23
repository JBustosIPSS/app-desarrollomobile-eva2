import { router } from 'expo-router';
import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native';
import { useTasks } from '../src/context/TaskContext';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setUserId } = useTasks(); 
  const validUsers: Record<string, string> = {
    admin: '1234',
    test: '0987',
  };
  const colorScheme = useColorScheme();
  const handleLogin = () => {
    setError('');

    if (validUsers[username] && password === validUsers[username]) {
      setUserId(username); 
      router.replace('/home'); 
    } else {
      setError('Credenciales inválidas. Por favor, ingresa un usuario y contraseña válidos.');
      setPassword('');
    }
  };

  const isDark = colorScheme === 'dark';
  const dynamicStyles = {
    textColor: isDark ? '#EAEAEA' : '#333333',
    inputBorderColor: isDark ? '#444444' : '#CCCCCC',
    cardBackground: isDark ? '#1F1F1F' : '#FFFFFF',
    inputBackground: isDark ? '#2B2B2B' : '#F7F7F7',
    errorColor: '#FF6347',
    buttonColor: isDark ? '#3E91FF' : '#007AFF',
  };

  const inputStyle = [
    styles.input,
    {
      color: dynamicStyles.textColor,
      borderColor: dynamicStyles.inputBorderColor,
      backgroundColor: dynamicStyles.inputBackground,
    }
  ];

  return (
    <View style={styles.centerContainer}>
      <View style={[styles.loginCard, { backgroundColor: dynamicStyles.cardBackground }]}>
        <Text style={[styles.title, { color: dynamicStyles.textColor }]}>
          Acceso al Sistema
        </Text>
        <Text style={[styles.subtitle, { color: dynamicStyles.textColor }]}>
          Ingresa tus credenciales para continuar.
        </Text>

        {error ? ( 
          <Text style={[styles.errorText, { color: dynamicStyles.errorColor }]}> 
            {error}
          </Text>
        ) : null}

        <Text style={[styles.label, { color: dynamicStyles.textColor }]}>Usuario</Text>
        <TextInput 
          style={inputStyle} 
          value={username} 
          onChangeText={setUsername} 
          autoCapitalize="none"
          placeholder="usuario" 
          placeholderTextColor={isDark ? '#888888' : '#AAAAAA'}
        />
        
        <Text style={[styles.label, { color: dynamicStyles.textColor }]}>Contraseña</Text>
        <TextInput 
          style={inputStyle} 
          value={password} 
          onChangeText={setPassword} 
          secureTextEntry 
          placeholder="******" 
          placeholderTextColor={isDark ? '#888888' : '#AAAAAA'}
        />
        
        <Button 
          title="Iniciar Sesión" 
          onPress={handleLogin} 
          color={dynamicStyles.buttonColor}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  loginCard: {
    width: '100%',
    maxWidth: 400,
    padding: 30,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
  },
  label: {
    marginBottom: 5,
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    marginBottom: 20,
    padding: 14,
    borderRadius: 8,
    fontSize: 16,
  },
  errorText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 20,
    padding: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 99, 71, 0.1)',
  },
  success: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center'
  },
});