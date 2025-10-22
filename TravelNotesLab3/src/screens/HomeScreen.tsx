// src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TipOfTheDay from '../components/TipOfTheDay';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.logo}>🌍 TravelNotes</Text>
            <TipOfTheDay />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-start', alignItems: 'center', paddingTop: 60 },
    logo: { fontSize: 28, fontWeight: '700', marginBottom: 20 }
});
