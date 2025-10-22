import React from 'react';
import { View, Text, StyleSheet, Button, Linking, Alert } from 'react-native';

export default function AboutScreen() {
    const name = 'Nikita Sukhovoi';
    const email = 'garnopolo@gmail.com'; // możesz zmienić na swoje dane

    const sendEmail = async () => {
        const url = `mailto:${email}?subject=Wiadomość%20z%20TravelNotes&body=Cześć!`;
        try {
            const supported = await Linking.canOpenURL(url);
            if (supported) await Linking.openURL(url);
            else Alert.alert('Błąd', 'Brak aplikacji do wysyłania e-maili');
        } catch {
            Alert.alert('Błąd', 'Nie udało się otworzyć aplikacji pocztowej');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>O twórcy</Text>
            <Text style={styles.field}>Imię: {name}</Text>
            <Text style={styles.field}>Email: {email}</Text>
            <View style={{ marginTop: 16 }}>
                <Button title="Wyślij wiadomość" onPress={sendEmail} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, paddingTop: 60 },
    title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
    field: { fontSize: 16, marginTop: 6 },
});
