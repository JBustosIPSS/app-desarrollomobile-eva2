import { router } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, Text, useColorScheme, View } from 'react-native';

export default function WelcomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const textColor = isDark ? '#EAEAEA' : '#333333';
  const backgroundColor = isDark ? '#121212' : '#FFFFFF';
  const buttonColor = isDark ? '#3E91FF' : '#007AFF';

  const goToLogin = () => {
    router.push('./login');
  };

  return (
    <View style={[styles.container, { backgroundColor: backgroundColor }]}>
      <Text style={[styles.title, { color: textColor }]}>
        Bienvenido a la Aplicación
      </Text>
      <Text style={[styles.subtitle, { color: textColor }]}>
        Toca el botón para iniciar sesión
      </Text>
      <View style={styles.buttonWrapper}>
        <Button title="Acceder al Login" onPress={goToLogin} color={buttonColor}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonWrapper: {
    width: '80%',
    maxWidth: 300,
  }
});