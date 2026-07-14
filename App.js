import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ActivityIndicator, StyleSheet, SafeAreaView, Image
} from 'react-native';

const API_KEY = '1c5a1d82d9fc95653b5f9efcdb02cd32';

export default function App() {
  const [ciudad, setCiudad] = useState('');
  const [clima, setClima] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const buscarClima = async () => {
    if (ciudad.trim() === '') return;
    setCargando(true);
    setError('');
    setClima(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`;
      const respuesta = await fetch(url);
      const datos = await respuesta.json();

      if (datos.cod === 401) {
        setError('API Key inválida o aún no activada. Espera unos minutos.');
      } else if (datos.cod === '404') {
        setError('Ciudad no encontrada. Verifica el nombre.');
      } else {
        setClima(datos);
      }
    } catch (e) {
      setError('Error de conexión. Verifica tu internet.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <SafeAreaView style={estilos.contenedor}>
      <Text style={estilos.titulo}>🌤 App del Clima</Text>

      <View style={estilos.filaEntrada}>
        <TextInput
          style={estilos.input}
          placeholder="Escribe una ciudad..."
          value={ciudad}
          onChangeText={setCiudad}
        />
        <TouchableOpacity style={estilos.boton} onPress={buscarClima}>
          <Text style={estilos.botonTexto}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {cargando && <ActivityIndicator size="large" color="#2c3e50" style={{ marginTop: 40 }} />}

      {error !== '' && (
        <Text style={estilos.error}>{error}</Text>
      )}

      {clima && (
        <View style={estilos.tarjeta}>
          <Text style={estilos.ciudad}>{clima.name}, {clima.sys.country}</Text>

          <Image
            style={estilos.icono}
            source={{ uri: `https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png` }}
          />

          <Text style={estilos.temperatura}>{Math.round(clima.main.temp)}°C</Text>
          <Text style={estilos.descripcion}>{clima.weather[0].description}</Text>

          <View style={estilos.filaDatos}>
            <View style={estilos.dato}>
              <Text style={estilos.datoLabel}>Sensación</Text>
              <Text style={estilos.datoValor}>{Math.round(clima.main.feels_like)}°C</Text>
            </View>
            <View style={estilos.dato}>
              <Text style={estilos.datoLabel}>Humedad</Text>
              <Text style={estilos.datoValor}>{clima.main.humidity}%</Text>
            </View>
            <View style={estilos.dato}>
              <Text style={estilos.datoLabel}>Viento</Text>
              <Text style={estilos.datoValor}>{Math.round(clima.wind.speed)} m/s</Text>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, paddingTop: 50, paddingHorizontal: 16, backgroundColor: '#f0f4f8' },
  titulo: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, color: '#2c3e50' },
  filaEntrada: { flexDirection: 'row', marginBottom: 16 },
  input: {
    flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8,
    paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, backgroundColor: '#fff'
  },
  boton: { backgroundColor: '#2c3e50', borderRadius: 8, justifyContent: 'center', paddingHorizontal: 16 },
  botonTexto: { color: '#fff', fontWeight: 'bold' },
  error: { color: '#c0392b', textAlign: 'center', marginTop: 20, fontSize: 15 },
  tarjeta: {
    backgroundColor: '#fff', borderRadius: 16, padding: 24,
    alignItems: 'center', marginTop: 16,
    borderWidth: 0.5, borderColor: '#ddd'
  },
  ciudad: { fontSize: 22, fontWeight: 'bold', color: '#2c3e50' },
  icono: { width: 80, height: 80 },
  temperatura: { fontSize: 64, fontWeight: 'bold', color: '#2c3e50' },
  descripcion: { fontSize: 18, color: '#7f8c8d', textTransform: 'capitalize', marginBottom: 20 },
  filaDatos: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
  dato: { alignItems: 'center' },
  datoLabel: { fontSize: 12, color: '#95a5a6' },
  datoValor: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
});