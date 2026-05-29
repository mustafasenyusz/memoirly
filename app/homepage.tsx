import { RootState } from '@/store/store';
import { cikisYAP } from '@/store/userSlice';
import { useRouter } from 'expo-router';
import { BookOpen, HelpCircle, Info, LifeBuoy, LogOut, PenTool, UserCheck } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

const HomepageScreen = () => {
  const aktifKullanici = useSelector((state: RootState) => state.user.aktifKullanici?.ad_soyad);
  const router = useRouter();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(cikisYAP());
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.kapsayici}>
      <ScrollView contentContainerStyle={styles.icerikKapsama} showsVerticalScrollIndicator={false}>
        
        <View style={styles.ustAlan}>
          <View>
            <Text style={styles.selamYazisi}>Hoş geldiniz,</Text>
            <Text style={styles.kullaniciAdi}>{aktifKullanici || 'Kullanıcı'}</Text>
          </View>
          <View style={styles.profilDaire}>
            <Text style={styles.profilHarf}>
              {aktifKullanici ? aktifKullanici.charAt(0).toUpperCase() : 'M'}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.anaKart} onPress={() => router.push('/gunlukekle')} activeOpacity={0.9}>
          <View style={styles.anaKartIcerik}>
            <Text style={styles.anaKartMotto}>Memoirly</Text>
            <Text style={styles.anaKartBaslik}>Yeni Bir Günlük Ekle</Text>
            <View style={styles.anaKartAltGrup}>
              <View style={styles.anaKartButon}>
                <Text style={styles.anaKartButonYazi}>Yazmaya Başla</Text>
                <PenTool size={16} color="#0F172A" strokeWidth={2.5} />
              </View>
            </View>
          </View>
        </TouchableOpacity>

        <Text style={styles.bolumBasligi}>Anı Defteri</Text>

        <TouchableOpacity style={styles.genisMenuKarti} onPress={() => router.push('/tumgunlukler')} activeOpacity={0.9}>
          <View style={styles.genisKartSol}>
            <View style={styles.genisIkonKutusu}>
              <BookOpen size={24} color="#FFFFFF" strokeWidth={2} />
            </View>
            <View style={styles.genisKartMetinAlani}>
              <Text style={styles.genisKartBaslik}>Tüm Günlüklerim</Text>
              <Text style={styles.genisKartAltYazi}>Geçmiş anılarınıza, düşüncelerinize ve kaydettiğiniz tüm satırlara göz atın.</Text>
            </View>
          </View>
        </TouchableOpacity>

        <Text style={styles.bolumBasligi}>Kurumsal & Destek</Text>

        <TouchableOpacity style={styles.yatayKart} onPress={() => router.push('/sss')} activeOpacity={0.7}>
          <View style={styles.yatayKartIcerik}>
            <View style={[styles.yatayIkonKutusu, styles.griIkonKutusu]}>
              <HelpCircle size={20} color="#64748B" strokeWidth={2} />
            </View>
            <View>
              <Text style={styles.yatayKartBaslik}>Sıkça Sorulan Sorular</Text>
              <Text style={styles.yatayKartAltYazi}>Uygulama kullanımı ve merak edilenler</Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.yatayKart} onPress={() => router.push('/uygulamahakkinda')} activeOpacity={0.7}>
          <View style={styles.yatayKartIcerik}>
            <View style={[styles.yatayIkonKutusu, styles.griIkonKutusu]}>
              <Info size={20} color="#64748B" strokeWidth={2} />
            </View>
            <View>
              <Text style={styles.yatayKartBaslik}>Uygulama Hakkında</Text>
              <Text style={styles.yatayKartAltYazi}>Memoirly versiyon, lisanslar ve vizyonumuz</Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.yatayKart} onPress={() => router.push('/yardim')} activeOpacity={0.7}>
          <View style={styles.yatayKartIcerik}>
            <View style={[styles.yatayIkonKutusu, styles.griIkonKutusu]}>
              <LifeBuoy size={20} color="#64748B" strokeWidth={2} />
            </View>
            <View>
              <Text style={styles.yatayKartBaslik}>Yardım & Destek</Text>
              <Text style={styles.yatayKartAltYazi}>Bizimle iletişime geçin ve geri bildirimde bulunun</Text>
            </View>
          </View>
        </TouchableOpacity>

        <Text style={styles.bolumBasligi}>Sistem</Text>

        <TouchableOpacity style={styles.yatayKart} onPress={() => router.push('/gelistiricihakkinda')} activeOpacity={0.7}>
          <View style={styles.yatayKartIcerik}>
            <View style={[styles.yatayIkonKutusu, styles.maviIkonKutusu]}>
              <UserCheck size={20} color="#0284C7" strokeWidth={2} />
            </View>
            <View>
              <Text style={styles.yatayKartBaslik}>Geliştirici Hakkında</Text>
              <Text style={styles.yatayKartAltYazi}>Memoirly arkasındaki hikayeyi tanıyın</Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.yatayKart, styles.cikisKart]} onPress={handleLogout} activeOpacity={0.7}>
          <View style={styles.yatayKartIcerik}>
            <View style={[styles.yatayIkonKutusu, styles.kirmiziIkonKutusu]}>
              <LogOut size={20} color="#EF4444" strokeWidth={2} />
            </View>
            <View>
              <Text style={[styles.yatayKartBaslik, styles.cikisMetni]}>Oturumu Kapat</Text>
              <Text style={styles.yatayKartAltYazi}>Güvenli bir şekilde çıkış yapın</Text>
            </View>
          </View>
        </TouchableOpacity>

        <View style={styles.altBilgi}>
          <Text style={styles.altBilgiYazi}>Memoirly • Güvenli ve Gizli Anı Defteri</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  kapsayici: { flex: 1, backgroundColor: '#F8FAFC' },
  icerikKapsama: { paddingHorizontal: 24, paddingBottom: 32 },
  ustAlan: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, marginBottom: 24 },
  selamYazisi: { fontSize: 15, color: '#64748B', fontWeight: '500' },
  kullaniciAdi: { fontSize: 26, fontWeight: '800', color: '#0F172A', letterSpacing: -0.5 },
  profilDaire: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#6366F1', justifyContent: 'center', alignItems: 'center', shadowColor: '#6366F1', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3 },
  profilHarf: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  anaKart: { width: '100%', borderRadius: 24, backgroundColor: '#0F172A', padding: 24, marginBottom: 28, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 6 },
  anaKartIcerik: { alignItems: 'flex-start' },
  anaKartMotto: { fontSize: 13, color: '#94A3B8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  anaKartBaslik: { fontSize: 22, fontWeight: '700', color: '#FFFFFF', marginBottom: 20 },
  anaKartAltGrup: { flexDirection: 'row', alignItems: 'center' },
  anaKartButon: { backgroundColor: '#FFFFFF', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 14, flexDirection: 'row', alignItems: 'center', gap: 8 },
  anaKartButonYazi: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  bolumBasligi: { fontSize: 14, fontWeight: '700', color: '#94A3B8', marginTop: 16, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.8 },
  genisMenuKarti: { width: '100%', backgroundColor: '#6366F1', borderRadius: 24, padding: 20, marginBottom: 16, shadowColor: '#6366F1', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 4 },
  genisKartSol: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  genisIkonKutusu: { width: 48, height: 48, borderRadius: 14, backgroundColor: 'rgba(255, 255, 255, 0.2)', justifyContent: 'center', alignItems: 'center' },
  genisKartMetinAlani: { flex: 1 },
  genisKartBaslik: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginBottom: 4 },
  genisKartAltYazi: { fontSize: 13, color: '#E0E7FF', lineHeight: 18, fontWeight: '400' },
  yatayKart: { width: '100%', backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 12 },
  cikisKart: { borderColor: '#FEE2E2' },
  cikisMetni: { color: '#EF4444' },
  yatayKartIcerik: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  yatayIkonKutusu: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  griIkonKutusu: { backgroundColor: '#F1F5F9' },
  maviIkonKutusu: { backgroundColor: '#E0F2FE' },
  kirmiziIkonKutusu: { backgroundColor: '#FEE2E2' },
  yatayKartBaslik: { fontSize: 14, fontWeight: '700', color: '#1E293B' },
  yatayKartAltYazi: { fontSize: 12, color: '#64748B', marginTop: 1 },
  altBilgi: { alignItems: 'center', marginTop: 24, paddingVertical: 10 },
  altBilgiYazi: { fontSize: 12, color: '#94A3B8', fontWeight: '500' },
});

export default HomepageScreen;