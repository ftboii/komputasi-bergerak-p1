import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  Alert, 
  ScrollView 
} from 'react-native';

export default function App() {
  // TODO 1: Ganti object PROFILE dengan data Anda
  const PROFILE = {
    nama: "Fatahillah furqan", // Ganti dengan namamu
    nim: "105841100123",    // Ganti dengan NIM-mu
    prodi: "Teknik Informatika", // Ganti dengan prodimu
    motto: "-Orang bodoh bisa bahagia dengan kebodohannya- -patrick star- ",
    hobi: ["Futsal", "Sholat 5 Waktu", "Gaming"],
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocKjSHvxYZIEkTsIxF0lYONvPlawbcCKm-kuQ6AjpycroFqJKMs=s576-c-no"
  };

  // TODO 2: Buat state kunjungan dengan useState(0)
  const [kunjungan, setKunjungan] = useState(0);
  
  // BONUS: Tambahkan counter kedua (misal: Kopi)
  const [kopi, setKopi] = useState(0);

  // TODO 3: Buat variabel tanggal (Bahasa Indonesia, format panjang)
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const tanggal = new Date().toLocaleDateString('id-ID', options);

  // TODO 4: Lengkapi showInfo agar memanggil Alert.alert(...)
  const showInfo = () => {
    Alert.alert(
      "Tentang Aplikasi",
      "Aplikasi Profil ini dibuat menggunakan React Native & Expo. Dibuat untuk menyelesaikan tugas Komputasi Bergerak."
    );
  };

  // BONUS: Tombol Bagikan -> Alert ringkasan profil
  const bagikanProfil = () => {
    Alert.alert(
      "Bagikan Profil",
      `Halo! Saya ${PROFILE.nama} (${PROFILE.nim}) dari program studi ${PROFILE.prodi}.\nMotto: ${PROFILE.motto}`
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar style="auto" />

      {/* TODO 5: Tampilkan tanggal di header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>{tanggal}</Text>
      </View>

      {/* TODO 6-7: Render Image avatar + nama + role(prodi/nim) + motto */}
      <View style={styles.card}>
        <Image 
          source={{ uri: PROFILE.avatar }} 
          style={styles.avatar} 
        />
        <Text style={styles.name}>{PROFILE.nama}</Text>
        <Text style={styles.role}>{PROFILE.prodi} | {PROFILE.nim}</Text>
        <Text style={styles.motto}>"{PROFILE.motto}"</Text>

        {/* TODO 8: Render daftar hobi sebagai chips menggunakan .map */}
        <View style={styles.chipsContainer}>
          {PROFILE.hobi.map((item, index) => (
            <View key={index} style={styles.chip}>
              <Text style={styles.chipText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* COUNTER SECTION */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Statistik Harian</Text>
        
        {/* Counter 1: Kunjungan Profil */}
        <View style={styles.counterRow}>
          <Text style={styles.counterLabel}>
            Kunjungan Profil
            {/* BONUS: Bila counter >= 5 tampilkan emoji 🔥 */}
            {kunjungan >= 5 ? ' 🔥' : ''}
          </Text>
          <View style={styles.counterControls}>
            {/* TODO 9, 10, 11: Tampilkan counter, Tombol Tambah & Reset */}
            <TouchableOpacity style={styles.btnSmall} onPress={() => setKunjungan(kunjungan + 1)}>
              <Text style={styles.btnSmallText}>+</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{kunjungan}</Text>
            <TouchableOpacity style={[styles.btnSmall, styles.btnReset]} onPress={() => setKunjungan(0)}>
              <Text style={styles.btnSmallText}>↺</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Counter 2 (Bonus): Minum Kopi */}
        <View style={styles.counterRow}>
          <Text style={styles.counterLabel}>
            Minum Kopi ☕
            {/* BONUS: Bila counter >= 5 tampilkan emoji 🔥 */}
            {kopi >= 5 ? ' 🔥' : ''}
          </Text>
          <View style={styles.counterControls}>
            <TouchableOpacity style={styles.btnSmall} onPress={() => setKopi(kopi + 1)}>
              <Text style={styles.btnSmallText}>+</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{kopi}</Text>
            <TouchableOpacity style={[styles.btnSmall, styles.btnReset]} onPress={() => setKopi(0)}>
              <Text style={styles.btnSmallText}>↺</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* TODO 12 & BONUS: Tombol Aksi Tambahan */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.btnPrimary} onPress={showInfo}>
          <Text style={styles.btnPrimaryText}>Tentang Aplikasi Ini</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btnPrimary, styles.btnSecondary]} onPress={bagikanProfil}>
          <Text style={[styles.btnPrimaryText, styles.btnSecondaryText]}>Bagikan Profil</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F3F4F6', // Latar belakang abu-abu sangat muda (khas modern)
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  header: {
    width: '100%',
    padding: 15,
    backgroundColor: '#e40825', // Warna Aksen Utama: Indigo
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#4F46E5',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 5,
  },
  role: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 10,
  },
  motto: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 20,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  chip: {
    backgroundColor: '#E0E7FF', // Warna chip senada dengan tema Indigo
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  chipText: {
    color: '#2162e5',
    fontWeight: '600',
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  counterLabel: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  counterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  counterValue: {
    fontSize: 18,
    fontWeight: 'bold',
    minWidth: 30,
    textAlign: 'center',
  },
  btnSmall: {
    backgroundColor: '#10B981', // Hijau untuk tombol Tambah
    width: 35,
    height: 35,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnReset: {
    backgroundColor: '#EF4444', // Merah untuk tombol Reset
  },
  btnSmallText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  actionContainer: {
    width: '100%',
    gap: 12,
  },
  btnPrimary: {
    backgroundColor: '#df2c2c',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnPrimaryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#df2c2c',
  },
  btnSecondaryText: {
    color: '#df2c2c',
  }
});