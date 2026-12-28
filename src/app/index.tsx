import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {
  const [nombre, setNombre] = useState('');
  const [jugadores, setJugadores] = useState<string[]>([]);
  const [equipoA, setEquipoA] = useState<string[]>([]);
  const [equipoB, setEquipoB] = useState<string[]>([]);

  function agregarJugador() {
    const limpio = nombre.trim();
    if (!limpio) return;
    setJugadores([...jugadores, limpio]);
    setNombre('');
  }

  function borrarJugador(indice: number) {
    setJugadores(jugadores.filter((_, i) => i !== indice));
  }

  function crearEquipos() {
    if (jugadores.length < 2) {
      Alert.alert('Faltan jugadores', 'Añade al menos 2 jugadores para crear los equipos.');
      return;
    }
    const mezclados = [...jugadores].sort(() => Math.random() - 0.5);
    const mitad = Math.ceil(mezclados.length / 2);
    setEquipoA(mezclados.slice(0, mitad));
    setEquipoB(mezclados.slice(mitad));
  }

  function limpiarTodo() {
    setJugadores([]);
    setEquipoA([]);
    setEquipoB([]);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.emoji}>⚽</Text>
      <Text style={styles.title}>Creador de Equipos</Text>
      <Text style={styles.subtitle}>Añade jugadores y crea dos equipos al azar</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <TextInput
            value={nombre}
            onChangeText={setNombre}
            placeholder="Nombre del jugador"
            placeholderTextColor="#9ca3af"
            style={styles.input}
            onSubmitEditing={agregarJugador}
          />
          <Pressable onPress={agregarJugador} style={styles.addButton}>
            <Text style={styles.addButtonText}>Añadir</Text>
          </Pressable>
        </View>

        <Text style={styles.section}>Jugadores ({jugadores.length})</Text>
        {jugadores.length === 0 ? (
          <Text style={styles.empty}>Todavía no hay jugadores. Añade el primero.</Text>
        ) : (
          jugadores.map((jugador, i) => (
            <Pressable key={i} onPress={() => borrarJugador(i)}>
              <Text style={styles.player}>• {jugador}  ✕</Text>
            </Pressable>
          ))
        )}
      </View>

      <Pressable onPress={crearEquipos} style={styles.createButton}>
        <Text style={styles.createButtonText}>🎲 Crear equipos al azar</Text>
      </Pressable>

      <Pressable onPress={limpiarTodo} style={styles.clearButton}>
        <Text style={styles.clearButtonText}>Limpiar todo</Text>
      </Pressable>

      {equipoA.length > 0 && (
        <View style={styles.teams}>
          <View style={[styles.team, styles.teamA]}>
            <Text style={styles.teamTitle}>🔵 Equipo A</Text>
            {equipoA.map((jugador, i) => (
              <Text key={i} style={styles.teamPlayer}>{i + 1}. {jugador}</Text>
            ))}
          </View>
          <View style={[styles.team, styles.teamB]}>
            <Text style={styles.teamTitle}>🔴 Equipo B</Text>
            {equipoB.map((jugador, i) => (
              <Text key={i} style={styles.teamPlayer}>{i + 1}. {jugador}</Text>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0b1220' },
  container: { padding: 24, paddingTop: 64, gap: 16 },
  emoji: { fontSize: 56, textAlign: 'center' },
  title: { fontSize: 34, fontWeight: 'bold', textAlign: 'center', color: '#fff' },
  subtitle: { fontSize: 16, textAlign: 'center', color: '#9ca3af' },
  card: { backgroundColor: '#16213a', borderRadius: 20, padding: 18, gap: 12 },
  row: { flexDirection: 'row', gap: 8 },
  input: { flex: 1, backgroundColor: '#0b1220', color: '#fff', borderWidth: 1, borderColor: '#2b3a5f', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16 },
  addButton: { backgroundColor: '#208AEF', borderRadius: 12, paddingHorizontal: 18, justifyContent: 'center' },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
  section: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 4 },
  empty: { color: '#9ca3af', fontSize: 15 },
  player: { fontSize: 18, color: '#e5e7eb' },
  createButton: { backgroundColor: '#16a34a', borderRadius: 999, paddingVertical: 18, alignItems: 'center' },
  createButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 19 },
  clearButton: { borderRadius: 999, paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: '#374151' },
  clearButtonText: { color: '#9ca3af', fontWeight: 'bold', fontSize: 16 },
  teams: { flexDirection: 'row', gap: 14 },
  team: { flex: 1, borderRadius: 20, padding: 16, gap: 8 },
  teamA: { backgroundColor: '#12325e' },
  teamB: { backgroundColor: '#5e1220' },
  teamTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  teamPlayer: { fontSize: 17, color: '#fff' },
});