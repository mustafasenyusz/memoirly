import { RootState } from '@/store/store';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

const WelcomeScreen = () => {
  const router = useRouter();
  const aktifKullanici = useSelector((state: RootState) => state.user.aktifKullanici);

  useEffect(() => {
    if (aktifKullanici) {
      router.replace("/homepage");
    }
  }, [aktifKullanici]);

  return (
    <SafeAreaView style={styles.kapsayici}>
      <ScrollView contentContainerStyle={styles.kaydirmaIcerik} showsVerticalScrollIndicator={false}>
        <View style={styles.ustAlan}>
          <View style={styles.logoDaire}>
            <Text style={styles.logoYazi}>M</Text>
          </View>
          <Text style={styles.markaAdi}>Memoirly</Text>
        </View>

        <View style={styles.ortaAlan}>
          <Text style={styles.spotBaslik}>Kişisel Günlüğünüze Hoş Geldiniz</Text>
          <Text style={styles.altYazi}>
            Düşüncelerinizi ve anılarınızı zahmetsizce kaydedin. Kendinizi ifade etmek, düzenlemek ve her anı saklamak için güvenli alanınız.
          </Text>
        </View>

        <View style={styles.altAlan}>
          <TouchableOpacity 
            style={[styles.buton, styles.birinciButon]} 
            onPress={() => router.push('/login')}
          >
            <Text style={[styles.butonYazi, styles.birinciButonYazi]}>Giriş Yap</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.altLinkKapsayici} 
            onPress={() => router.push('/register')}
          >
            <Text style={styles.altLinkNormalYazi}>Hesabınız yok mu? </Text>
            <Text style={styles.altLinkVurguluYazi}>Kayıt Ol</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.altBilgi}>
          <Text style={styles.altBilgiYazi}>Memoirly Hakkında</Text>
          <Text style={styles.altBilgiYazi}>•</Text>
          <Text style={styles.altBilgiYazi}>Kullanım Koşulları</Text>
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
    paddingTop: 40,
    marginTop: 20,
  },
  logoDaire: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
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
    marginVertical: 40,
  },
  spotBaslik: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: 16,
  },
  altYazi: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '400',
  },
  altAlan: {
    paddingHorizontal: 24,
    marginBottom: 30,
    alignItems: 'center',
  },
  buton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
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
  altLinkKapsayici: {
    flexDirection: 'row',
    marginTop: 16,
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
  altBilgi: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  altBilgiYazi: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
});

export default WelcomeScreen;