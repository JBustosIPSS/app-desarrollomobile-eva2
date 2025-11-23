import React from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';
import LoginScreen from '../../components/LoginScreen';

export default function LoginWrapperScreen() {
    const colorScheme = useColorScheme();
    const backgroundColor = colorScheme === 'dark' ? styles.dark.backgroundColor : styles.light.backgroundColor;

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: backgroundColor },
            ]}>
            <LoginScreen />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
    },
    light: { backgroundColor: '#ffffff' },
    dark: { backgroundColor: '#121212' },
});