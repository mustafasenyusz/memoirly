import { RootState } from "@/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useRouter } from "expo-router";
import { ArrowLeft, BookOpen, Calendar, ChevronRight } from "lucide-react-native";
import React from "react";
import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";

const selectTumGunlukler = (state: RootState) => state.daily.tumGunlukler;
const selectAktifKullaniciId = (state: RootState) => state.user.aktifKullanici?.id;

const selectKullaniciGunlukleri = createSelector(
    [selectTumGunlukler, selectAktifKullaniciId],
    (tumGunlukler, aktifKullaniciId) => {
        if (!tumGunlukler) return [];
        return tumGunlukler.filter((bul) => bul.yazan_id === aktifKullaniciId);
    }
);

const TumgunluklerScreen = () => {
    const router = useRouter();
    const kullaniciGunlukleri = useSelector(selectKullaniciGunlukleri);

    const tarihiFormatla = (isoTarih: string) => {
        try {
            const d = new Date(isoTarih);
            return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
        } catch {
            return "Bilinmeyen Tarih";
        }
    };

    return (
        <SafeAreaView style={styles.kapsayici}>
            <StatusBar barStyle="dark-content" />
            
            <View style={styles.ustBar}>
                <TouchableOpacity style={styles.geriButonu} onPress={() => router.back()} activeOpacity={0.7}>
                    <ArrowLeft size={22} color="#0F172A" strokeWidth={2.5} />
                </TouchableOpacity>
                <Text style={styles.markaLogosu}>Memoirly</Text>
                <View style={styles.simetriBoslugu} />
            </View>

            <View style={styles.baslikAlani}>
                <Text style={styles.anaBaslik}>Geçmiş Satırlar</Text>
                <Text style={styles.altBaslik}>
                    {kullaniciGunlukleri.length > 0 
                        ? `Bugüne kadar kaleme aldığın ${kullaniciGunlukleri.length} özel anı.`
                        : "Zihni rahatlatma vakti."}
                </Text>
            </View>

            <FlatList
                data={kullaniciGunlukleri}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listeIcerik}
                extraData={kullaniciGunlukleri}
                ListEmptyComponent={
                    <View style={styles.bosDurumKapsayici}>
                        <View style={styles.bosDurumIkonKutusu}>
                            <BookOpen size={32} color="#6366F1" strokeWidth={2} />
                        </View>
                        <Text style={styles.bosDurumBaslik}>Defter henüz boş</Text>
                        <Text style={styles.bosDurumAltYazi}>
                            Buraya sadece senin anahtarınla açılan anıların listelenecek. İlk satırı yazmaya ne dersin?
                        </Text>
                        <TouchableOpacity 
                            style={styles.bosDurumButonu} 
                            onPress={() => router.push("/gunlukekle")}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.bosDurumButonYazi}>İlk Anımı Yaz</Text>
                        </TouchableOpacity>
                    </View>
                }
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        style={styles.gunlukKart} 
                        activeOpacity={0.9}
                        onPress={() => {
                            router.push({
                                pathname: "/detay",
                                params: { id: item.id }
                            });
                        }}
                    >
                        <View style={styles.kartUstGrup}>
                            <View style={styles.tarihGrubu}>
                                <Calendar size={14} color="#64748B" strokeWidth={2.2} />
                                <Text style={styles.kartTarih}>{tarihiFormatla(item.tarih || new Date().toISOString())}</Text>
                            </View>
                            <ChevronRight size={16} color="#94A3B8" />
                        </View>
                        
                        <Text style={styles.kartMetni} numberOfLines={3}>
                            {item.icerik}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    kapsayici: { flex: 1, backgroundColor: "#F8FAFC" },
    ustBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, marginTop: 8, marginBottom: 24 },
    geriButonu: { width: 40, height: 40, borderRadius: 12, backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#E2E8F0", shadowColor: "#0F172A", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.02, shadowRadius: 4, elevation: 1 },
    markaLogosu: { fontSize: 16, fontWeight: "700", color: "#6366F1", letterSpacing: -0.3 },
    simetriBoslugu: { width: 40 },
    baslikAlani: { paddingHorizontal: 24, marginBottom: 24 },
    anaBaslik: { fontSize: 28, fontWeight: "800", color: "#0F172A", letterSpacing: -0.6, marginBottom: 6 },
    altBaslik: { fontSize: 14, color: "#64748B", fontWeight: "400", lineHeight: 20 },
    listeIcerik: { paddingHorizontal: 24, paddingBottom: 40 },
    gunlukKart: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: "#E2E8F0", shadowColor: "#0F172A", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.02, shadowRadius: 10, elevation: 2 },
    kartUstGrup: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
    tarihGrubu: { flexDirection: "row", alignItems: "center", gap: 6 },
    kartTarih: { fontSize: 13, color: "#64748B", fontWeight: "600" },
    kartMetni: { fontSize: 15, color: "#334155", lineHeight: 22, fontWeight: "400" },
    bosDurumKapsayici: { alignItems: "center", justifyContent: "center", marginTop: 60, paddingHorizontal: 20 },
    bosDurumIkonKutusu: { width: 64, height: 64, borderRadius: 22, backgroundColor: "#EEF2FF", justifyContent: "center", alignItems: "center", marginBottom: 18 },
    bosDurumBaslik: { fontSize: 18, fontWeight: "700", color: "#0F172A", marginBottom: 8 },
    bosDurumAltYazi: { fontSize: 14, color: "#64748B", textAlign: "center", lineHeight: 22, marginBottom: 24 },
    bosDurumButonu: { backgroundColor: "#0F172A", paddingVertical: 14, paddingHorizontal: 28, borderRadius: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 2 },
    bosDurumButonYazi: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 }
});

export default TumgunluklerScreen;