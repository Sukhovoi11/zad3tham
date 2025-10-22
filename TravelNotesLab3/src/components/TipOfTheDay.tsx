import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TIPS = [
    'Planuj wcześniej — oszczędzisz czas i pieniądze!',
    'Zrób zdjęcie biletu i dokumentów — kopie mogą się przydać.',
    'Spróbuj lokalnej kuchni — to część kultury.',
    'Pobierz mapy offline dla bezpieczeństwa.',
    'Zapisuj krótkie notatki zaraz po wydarzeniach.'
];

export default function TipOfTheDay() {
    // losowa porada przy pierwszym renderze
    const tip = useMemo(() => {
        const idx = Math.floor(Math.random() * TIPS.length);
        return TIPS[idx];
    }, []);

    const startTime = useMemo(() => new Date(), []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Porada dnia</Text>
            <Text style={styles.tip}>{tip}</Text>
            <Text style={styles.time}>Data uruchomienia: {startTime.toLocaleString()}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 16, alignItems: 'center' },
    title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
    tip: { fontSize: 16, textAlign: 'center', marginBottom: 8 },
    time: { fontSize: 12, color: '#666' },
});
