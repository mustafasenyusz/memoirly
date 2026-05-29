import { gunlukGUNCELLE, gunlukSil } from "@/store/dailySlice";
import { RootState } from "@/store/store";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Calendar, Check, Clock, Edit2, Trash2 } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";

const GunlukDetayScreen = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const { id } = useLocalSearchParams();

    const gunluk = useSelector((state: RootState) =>
        (state.daily.tumGunlukler || []).find((item) => item.id === id)
    );

    const [duzenlemeModu, setDuzenlemeModu] = useState(false);
    const [yeniIcerik, setYeniIcerik] = useState("");

    useEffect(() => {
        if (gunluk) {
            setYeniIcerik(gunluk.icerik);
        }
    }, [gunluk]);

    const tarihiFormatla = (isoTarih: string) => {
        try {
            const d = new Date(isoTarih);
            return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
        } catch {
            return "Bilinmeyen Tarih";
        }
    };

    const saatiFormatla = (isoTarih: string) => {
        try {
            const d = new Date(isoTarih);
            return d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
        } catch {
            return "--:--";
        }
    };

    const gunluguSil = () => {
        Alert.alert(
            "Anıyı Sil",
            "Bu satırları kalıcı olarak silmek istediğine emin misin?",
            [
                { text: "Vazgeç", style: "cancel" },
                {
                    text: "Sil",
                    style: "destructive",
                    onPress: () => {
                        if (typeof id === "string") {
                            dispatch(gunlukSil(id));
                            router.back();
                        }
                    }
                }
            ]
        );
    };

    const gunluguKaydet = () => {
        if (!yeniIcerik.trim()) {
            Alert.alert("Hata", "Lütfen geçerli bir içerik girin. Boş anı kaydedilemez.");
            return;
        }

        if (typeof id === "string") {
            dispatch(gunlukGUNCELLE({ id, yeniIcerik }));
            setDuzenlemeModu(false);
        }
    };

    if (!gunluk) {
        return (
            <SafeAreaView style={styles.hataKapsayici}>
                <StatusBar barStyle="dark-content" />
                <Text style={styles.hataYazisi}>Anı bulunamadı.</Text>
                <TouchableOpacity style={styles.hataButonu} onPress={() => router.back()} activeOpacity={0.8}>
                    <Text style={styles.hataButonYazi}>Geri Dön</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.kapsayici}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.ustBar}>
                <TouchableOpacity style={styles.ustBarButon} onPress={() => router.back()} activeOpacity={0.7}>
                    <ArrowLeft size={22} color="#0F172A" strokeWidth={2.5} />
                </TouchableOpacity>
                
                <View style={styles.markaKapsayici}>
                    <Text style={styles.markaLogosu}>Memoirly</Text>
                </View>
                
                <View style={styles.ustSagButonlar}>
                    <TouchableOpacity 
                        style={[styles.ustBarButon, duzenlemeModu && styles.kaydetButonu]} 
                        onPress={duzenlemeModu ? gunluguKaydet : () => setDuzenlemeModu(true)} 
                        activeOpacity={0.7}
                    >
                        {duzenlemeModu ? (
                            <Check size={20} color="#10B981" strokeWidth={2.5} />
                        ) : (
                            <Edit2 size={18} color="#0F172A" strokeWidth={2.2} />
                        )}
                    </TouchableOpacity>

                    {!duzenlemeModu && (
                        <TouchableOpacity style={[styles.ustBarButon, styles.silButonu]} onPress={gunluguSil} activeOpacity={0.7}>
                            <Trash2 size={20} color="#EF4444" strokeWidth={2} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.icerikKapsama} showsVerticalScrollIndicator={false}>
                <View style={styles.metaAlani}>
                    <View style={styles.metaEtiket}>
                        <Calendar size={14} color="#6366F1" strokeWidth={2.2} />
                        <Text style={styles.metaMetin}>{tarihiFormatla(gunluk.tarih || new Date().toISOString())}</Text>
                    </View>
                    <View style={styles.metaEtiket}>
                        <Clock size={14} color="#6366F1" strokeWidth={2.2} />
                        <Text style={styles.metaMetin}>{saatiFormatla(gunluk.tarih || new Date().toISOString())}</Text>
                    </View>
                </View>

                <View style={styles.metinAlani}>
                    {duzenlemeModu ? (
                        <TextInput
                            style={styles.girdiAlani}
                            multiline
                            value={yeniIcerik}
                            onChangeText={setYeniIcerik}
                            autoFocus
                            textAlignVertical="top"
                        />
                    ) : (
                        <Text style={styles.gunlukMetni}>{gunluk.icerik}</Text>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    kapsayici: { flex: 1, backgroundColor: "#F8FAFC" },
    ustBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, marginTop: 8, marginBottom: 16 },
    markaKapsayici: { flex: 1, alignItems: "center", justifyContent: "center" },
    markaLogosu: { fontSize: 16, fontWeight: "700", color: "#6366F1", letterSpacing: -0.3 },
    ustSagButonlar: { flexDirection: "row", gap: 8, minWidth: 40, justifyContent: "flex-end" },
    ustBarButon: { width: 40, height: 40, borderRadius: 12, backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#E2E8F0", shadowColor: "#0F172A", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.02, shadowRadius: 4, elevation: 1 },
    silButonu: { borderColor: "#FEE2E2", backgroundColor: "#FEF2F2" },
    kaydetButonu: { borderColor: "#D1FAE5", backgroundColor: "#ECFDF5" },
    icerikKapsama: { paddingHorizontal: 24, paddingBottom: 40 },
    metaAlani: { flexDirection: "row", gap: 12, marginTop: 16, marginBottom: 24 },
    metaEtiket: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#EEF2FF", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
    metaMetin: { fontSize: 13, color: "#6366F1", fontWeight: "600" },
    metinAlani: { backgroundColor: "#FFFFFF", borderRadius: 24, padding: 24, borderWidth: 1, borderColor: "#E2E8F0", shadowColor: "#0F172A", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.01, shadowRadius: 8, elevation: 1, minHeight: 200 },
    gunlukMetni: { fontSize: 16, color: "#1E293B", lineHeight: 26, fontWeight: "400" },
    girdiAlani: { fontSize: 16, color: "#1E293B", lineHeight: 26, fontWeight: "400", padding: 0 },
    hataKapsayici: { flex: 1, backgroundColor: "#F8FAFC", justifyContent: "center", alignItems: "center", padding: 24 },
    hataYazisi: { fontSize: 16, color: "#64748B", fontWeight: "500", marginBottom: 16 },
    hataButonu: { backgroundColor: "#0F172A", paddingVertical: 12, paddingHorizontal: 24, borderRadius: 14 },
    hataButonYazi: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 }
});

export default GunlukDetayScreen;