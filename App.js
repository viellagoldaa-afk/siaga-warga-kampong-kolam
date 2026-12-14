import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>SIAGA WARGA</Text>
      <Text style={styles.subtitle}>KAMPONG KOLAM</Text>
      <Text style={styles.desc}>Aplikasi Laporan Warga - Lapor, Pantau, Aman.</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Buat Laporan</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button2}>
        <Text style={styles.buttonText}>Lihat Laporan</Text>
      </TouchableOpacity>
      <Text style={styles.footer}>Versi 1.0 - Dibuat untuk Warga Kampong Kolam</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#16a34a', marginTop: 60, textAlign: 'center' },
  subtitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  desc: { fontSize: 15, textAlign: 'center', color: '#555', marginBottom: 30 },
  button: { backgroundColor: '#16a34a', padding: 15, borderRadius: 12, marginBottom: 12 },
  button2: { backgroundColor: '#0ea5e9', padding: 15, borderRadius: 12, marginBottom: 12 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  footer: { textAlign: 'center', color: '#999', marginTop: 30, fontSize: 12 },
});
