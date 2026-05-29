import { girisYAP } from "@/store/userSlice";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";

const LoginScreen = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [kullanici_adi, setKullanici_adi] = useState("");
  const [sifre, setSifre] = useState("");
  const [sifreGizli, setSifreGizli] = useState(true);

  const HandleLogin = () => {
    if (!kullanici_adi || !sifre) {
      return;
    }
    dispatch(girisYAP({ kullanici_adi, sifre }));
    router.push("/homepage");
  };

  return (
    <SafeAreaView style={styles.kapsayici}>
      <ScrollView contentContainerStyle={styles.kaydirmaIcerik} showsVerticalScrollIndicator={false}>
        <View style={styles.ustAlan}>
          <TouchableOpacity style={styles.geriButonu} onPress={() => router.back()}>
            <Text style={styles.geriButonYazi}>←</Text>
          </TouchableOpacity>
          <View style={styles.logoDaire}>
            <Text style={styles.logoYazi}>M</Text>
          </View>
          <Text style={styles.markaAdi}>Memoirly</Text>
        </View>

        <View style={styles.ortaAlan}>
          <Text style={styles.spotBaslik}>Giriş Yap</Text>
          <Text style={styles.altYazi}>
            Lütfen kullanıcı adı ve şifrenizi girerek anılarınızı kaydetmeye devam edin.
          </Text>
        </View>

        <View style={styles.formAlan}>
          <View style={styles.inputGrup}>
            <TextInput
              style={styles.input}
              placeholder="Kullanıcı Adı veya Telefon"
              placeholderTextColor="#94A3B8"
              autoCapitalize="none"
              onChangeText={setKullanici_adi}
              value={kullanici_adi}
            />
          </View>

          <View style={styles.inputGrup}>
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
              <TouchableOpacity 
                style={styles.gozButonu} 
                onPress={() => setSifreGizli(!sifreGizli)}
              >
                <Text style={styles.gozYazi}>{sifreGizli ? "Göster" : "Gizle"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={[styles.buton, styles.birinciButon]} onPress={HandleLogin}>
            <Text style={[styles.butonYazi, styles.birinciButonYazi]}>Giriş Yap</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.altAlan}>
          <TouchableOpacity style={styles.altLinkKapsayici} onPress={() => router.push("/register")}>
            <Text style={styles.altLinkNormalYazi}>Hesabınız yok mu? </Text>
            <Text style={styles.altLinkVurguluYazi}>Kayıt Ol</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;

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
    paddingTop: 20,
    position: 'relative',
    width: '100%',
  },
  geriButonu: {
    position: 'absolute',
    left: 24,
    top: 20,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  geriButonYazi: {
    fontSize: 20,
    color: '#1E293B',
    fontWeight: '600',
  },
  logoDaire: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 60,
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
    marginVertical: 24,
  },
  spotBaslik: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: 12,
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
  },
  inputGrup: {
    marginBottom: 12,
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
  sifreKapsayici: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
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
    marginTop: 12,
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
    marginBottom: 20,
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