import { kayitOL, KullaniciTipi } from '@/store/userSlice';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';

const RegisterScreen = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [kullanici_adi, setKullanici_adi] = useState("");
  const [sifre, setSifre] = useState("");
  const [sifreTekrar, setSifreTekrar] = useState("");
  const [cinsiyet, setCinsiyet] = useState("");
  const [telefon_numarasi, setTelefon_numarasi] = useState("");
  const [ad_soyad, setAd_soyad] = useState("");
  const [sifreGizli, setSifreGizli] = useState(true);

  const handleRegister = () => {
    if (!kullanici_adi || !sifre || !sifreTekrar || !cinsiyet || !ad_soyad) {
      Alert.alert("Hata", "Lütfen gerekli tüm alanları doldurunuz.");
      return;
    }

    if (sifre !== sifreTekrar) {
      Alert.alert("Hata", "Girdiğiniz şifreler birbiriyle uyuşmuyor.");
      return;
    }

    const yeniKullanici: KullaniciTipi = {
      id: Date.now().toString(),
      kullanici_adi,
      ad_soyad,
      telefon_numarasi: telefon_numarasi || undefined,
      sifre,
      cinsiyet,
      kayit_tarihi: new Date().toLocaleDateString('tr-TR'),
      rol: "kullanici",
    };

    dispatch(kayitOL(yeniKullanici));
    Alert.alert("Başarılı", "Kullanıcı kaydı başarıyla tamamlandı.", [
      { text: "Tamam", onPress: () => router.replace("/login") }
    ]);
  };

  return (
    <SafeAreaView style={styles.kapsayici}>
      <ScrollView contentContainerStyle={styles.kaydirmaIcerik} showsVerticalScrollIndicator={false}>
        <View style={styles.ustAlan}>
          <TouchableOpacity style={styles.geriButonu} onPress={() => router.back()} activeOpacity={0.7}>
            <ArrowLeft size={20} color="#1E293B" strokeWidth={2.5} />
          </TouchableOpacity>
          <View style={styles.logoDaire}>
            <Text style={styles.logoYazi}>M</Text>
          </View>
          <Text style={styles.markaAdi}>Memoirly</Text>
        </View>

        <View style={styles.ortaAlan}>
          <Text style={styles.spotBaslik}>Hesap Oluştur</Text>
          <Text style={styles.altYazi}>Aramıza katılın ve anılarınızı güvenle kaydetmeye başlayın.</Text>
        </View>

        <View style={styles.formAlan}>
          <TextInput
            style={styles.input}
            placeholder="Ad Soyad"
            placeholderTextColor="#94A3B8"
            onChangeText={setAd_soyad}
            value={ad_soyad}
          />

          <TextInput
            style={styles.input}
            placeholder="Kullanıcı Adı"
            placeholderTextColor="#94A3B8"
            autoCapitalize="none"
            onChangeText={setKullanici_adi}
            value={kullanici_adi}
          />

          <TextInput
            style={styles.input}
            placeholder="Telefon Numarası (Opsiyonel)"
            placeholderTextColor="#94A3B8"
            keyboardType="phone-pad"
            onChangeText={setTelefon_numarasi}
            value={telefon_numarasi}
          />

          <View style={styles.cinsiyetKapsayici}>
            <TouchableOpacity 
              style={[styles.cinsiyetButon, cinsiyet === "Erkek" && styles.aktifCinsiyetButon]}
              onPress={() => setCinsiyet("Erkek")}
              activeOpacity={0.8}
            >
              <Text style={[styles.cinsiyetMetin, cinsiyet === "Erkek" && styles.aktifCinsiyetMetin]}>Erkek</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.cinsiyetButon, cinsiyet === "Kadın" && styles.aktifCinsiyetButon]}
              onPress={() => setCinsiyet("Kadın")}
              activeOpacity={0.8}
            >
              <Text style={[styles.cinsiyetMetin, cinsiyet === "Kadın" && styles.aktifCinsiyetMetin]}>Kadın</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sifreKapsayici}>
            <TextInput
              style={[styles.input, styles.sifreInput]}
              placeholder="Şifre"
              placeholderTextColor="#94A3B8"
              secureTextEntry={sifreGizli}
              autoCapitalize="none"
              onChangeText={setSifre}
              value={sifre}
            />
            <TouchableOpacity style={styles.gozButonu} onPress={() => setSifreGizli(!sifreGizli)} activeOpacity={0.7}>
              <Text style={styles.gozYazi}>{sifreGizli ? "Göster" : "Gizle"}</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Şifre Tekrar"
            placeholderTextColor="#94A3B8"
            secureTextEntry={sifreGizli}
            autoCapitalize="none"
            onChangeText={setSifreTekrar}
            value={sifreTekrar}
          />

          <TouchableOpacity style={[styles.buton, styles.birinciButon]} onPress={handleRegister} activeOpacity={0.9}>
            <Text style={[styles.butonYazi, styles.birinciButonYazi]}>Kayıt Ol</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.altAlan}>
          <TouchableOpacity style={styles.altLinkKapsayici} onPress={() => router.push("/login")} activeOpacity={0.7}>
            <Text style={styles.altLinkNormalYazi}>Zaten hesabınız var mı? </Text>
            <Text style={styles.altLinkVurguluYazi}>Giriş Yap</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  kaydirmaIcerik: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  ustAlan: {
    alignItems: 'center',
    paddingTop: 10,
    position: 'relative',
    width: '100%',
  },
  geriButonu: {
    position: 'absolute',
    left: 24,
    top: 10,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  logoDaire: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 50,
  },
  logoYazi: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#5A52E5',
  },
  markaAdi: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E293B',
    letterSpacing: 1.5,
  },
  ortaAlan: {
    paddingHorizontal: 32,
    marginVertical: 16,
  },
  spotBaslik: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: 8,
  },
  altYazi: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '400',
  },
  formAlan: {
    paddingHorizontal: 24,
    width: '100%',
    gap: 12,
  },
  input: {
    width: '100%',
    height: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#1E293B',
  },
  cinsiyetKapsayici: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  cinsiyetButon: {
    flex: 1,
    height: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aktifCinsiyetButon: {
    borderColor: '#5A52E5',
    backgroundColor: '#F5F3FF',
  },
  cinsiyetMetin: {
    fontSize: 15,
    color: '#64748B',
    fontWeight: '600',
  },
  aktifCinsiyetMetin: {
    color: '#5A52E5',
  },
  sifreKapsayici: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    width: '100%',
  },
  sifreInput: {
    paddingRight: 64,
  },
  gozButonu: {
    position: 'absolute',
    right: 16,
    height: '100%',
    justifyContent: 'center',
  },
  gozYazi: {
    fontSize: 14,
    color: '#5A52E5',
    fontWeight: '700',
  },
  buton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  birinciButon: {
    backgroundColor: '#5A52E5',
    shadowColor: '#5A52E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  butonYazi: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  birinciButonYazi: {
    color: '#FFFFFF',
  },
  altAlan: {
    paddingHorizontal: 24,
    marginTop: 16,
    marginBottom: 10,
    alignItems: 'center',
  },
  altLinkKapsayici: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  altLinkNormalYazi: {
    fontSize: 15,
    color: '#64748B',
    fontWeight: '500',
  },
  altLinkVurguluYazi: {
    fontSize: 15,
    color: '#5A52E5',
    fontWeight: '700',
  },
});

export default RegisterScreen;