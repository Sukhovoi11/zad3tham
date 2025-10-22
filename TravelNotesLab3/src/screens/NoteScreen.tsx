import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@travelnotes_note';

export default function NoteScreen() {
    const [note, setNote] = useState<string>('');
    const [loaded, setLoaded] = useState(false);

    // 🔹 Ładowanie zapisanej notatki przy uruchomieniu
    useEffect(() => {
        (async () => {
            try {
                const saved = await AsyncStorage.getItem(STORAGE_KEY);
                if (saved !== null) setNote(saved);
            } catch (e) {
                Alert.alert('Błąd', 'Nie udało się załadować notatki');
            } finally {
                setLoaded(true);
            }
        })();
    }, []);

    // 🔹 Zapisywanie notatki
    const saveNote = async () => {
        console.log('Zapisuję notatkę:', note);
        try {
            await AsyncStorage.setItem(STORAGE_KEY, note);
            const check = await AsyncStorage.getItem(STORAGE_KEY);
            console.log('Sprawdzenie zapisanej notatki:', check);
            Alert.alert('Sukces', 'Notatka została zapisana lokalnie');
        } catch (e) {
            Alert.alert('Błąd', 'Nie udało się zapisać notatki');
            console.error('Błąd zapisu:', e);
        }
    };

    // 🔹 Usuwanie notatki
    const clearNote = async () => {
        try {
            await AsyncStorage.removeItem(STORAGE_KEY);
            setNote('');
            Alert.alert('Usunięto', 'Notatka została usunięta');
        } catch {
            Alert.alert('Błąd', 'Nie udało się usunąć notatki');
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.container}>
                    <Text style={styles.title}>Edytuj notatkę</Text>

                    <TextInput
                        style={styles.input}
                        multiline
                        placeholder="Napisz tutaj swoją notatkę..."
                        value={note}
                        onChangeText={setNote}
                        textAlignVertical="top"
                    />

                    <View style={styles.buttons}>
                        <Button title="💾 Zapisz" onPress={saveNote} />
                        <View style={{ width: 12 }} />
                        <Button title="🗑️ Usuń" onPress={clearNote} color="#c00" />
                    </View>

                    {!loaded && <Text style={styles.loading}>Ładowanie...</Text>}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 40,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 16,
        textAlign: 'center',
    },
    input: {
        height: 300,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        backgroundColor: '#fff',
    },
    buttons: {
        flexDirection: 'row',
        marginTop: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loading: {
        marginTop: 10,
        textAlign: 'center',
        color: '#666',
    },
});
