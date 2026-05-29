import { useRouter } from "expo-router";
import { ArrowLeft, ChevronDown, ChevronUp, HelpCircle } from "lucide-react-native";
import React, { useState } from "react";
import { LayoutAnimation, Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, UIManager, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface SssTipi {
    id: string;
    soru: string;
    cevap: string;
}

const sssVerisi: SssTipi[] = [
    {
        id: "1",
        soru: "Memoirly tam olarak ne işe yarar?",
        cevap: "Memoirly, gün içinde yaşadığın anıları, hisleri ve düşünceleri tamamen güvenli ve minimalist bir ortamda kaleme almanı sağlayan kişisel bir dijital günlüktür. Zihnini rahatlatmak ve geçmişe dönüp satırlarını incelemek için tasarlanmıştır."
    },
    {
        id: "2",
        soru: "Yazdığım günlükler güvende mi?",
        cevap: "Kesinlikle. Memoirly'de kaleme aldığın her satır sadece senin cihazında ve senin erişebileceğin şekilde yerel hafızada saklanır. Üçüncery şahıslar veya dış sunucular anılarına asla erişemez."
    },
    {
        id: "3",
        soru: "Anılarımı sonradan düzenleyebilir veya silebilir miyim?",
        cevap: "Evet, geçmiş satırlarında listelenen herhangi bir anıya tıklayarak detay ekranına gidebilir, sağ üstteki butonları kullanarak anını tamamen silebilir veya dilediğin gibi güncelleyebilirsin."
    },
    {
        id: "4",
        soru: "Günlük eklerken tarih ve saat otomatik mi ayarlanıyor?",
        cevap: "Evet, sen sadece içinden geçenleri yazıp kaydet butonuna bastığında, Memoirly o anki güncel tarih ve saati anına otomatik olarak mühürler."
    },
    {
        id: "5",
        soru: "Uygulamayı kullanmak için internet bağlantısı gerekiyor mu?",
        cevap: "Hayır, Memoirly tamamen offline (çevrimdışı) çalışacak şekilde optimize edilmiştir. İnternet bağlantın olmasa bile dilediğin an anılarını yazabilir, düzenleyebilir i geçmiş satırlarına göz atabilirsin."
    },
    {
        id: "6",
        soru: "Uygulamayı silersem anılarım kaybolur mu?",
        cevap: "Veriler güvenlik gerekçesiyle tamamen senin cihazının yerel depolama alanında saklandığı için, uygulamayı cihazından tamamen kaldırırsan içerideki anıların da kalıcı olarak silinir."
    },
    {
        id: "7",
        soru: "Günlük metinlerinde herhangi bir karakter sınırı var mı?",
        cevap: "Hayır, zihnini özgür bırakman için herhangi bir limit koymadık. İster birkaç kelimelik kısa bir not düş, ister sayfalarca süren uzun bir iç döküş gerçekleştir; Memoirly sınır tanımaz."
    },
    {
        id: "8",
        soru: "Gelecekte anılarıma şifre koyma özelliği gelecek mi?",
        cevap: "Memoirly'nin gizlilik odaklı vizyonu doğrultusunda, sonraki güncellemelerde uygulamaya giriş yaparken FaceID / TouchID veya özel bir PIN kodu ile kilit açma özelliğinin getirilmesi planlanmaktadır."
    }
];

export default function SssScreen() {
    const router = useRouter();
    const [acikSoruId, setAcikSoruId] = useState<string | null>(null);

    const soruTetikle = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setAcikSoruId(acikSoruId === id ? null : id);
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
                <View style={styles.ikonKutusu}>
                    <HelpCircle size={28} color="#6366F1" strokeWidth={2.2} />
                </View>
                <Text style={styles.anaBaslik}>Aklına Takılanlar</Text>
                <Text style={styles.altBaslik}>Memoirly hakkında merak ettiğin temel sorular ve cevapları.</Text>
            </View>

            <ScrollView contentContainerStyle={styles.listeIcerik} showsVerticalScrollIndicator={false}>
                {sssVerisi.map((item) => {
                    const isOpen = acikSoruId === item.id;
                    return (
                        <View key={item.id} style={[styles.kart, isOpen && styles.aktifKart]}>
                            <TouchableOpacity
                                style={styles.kartBaslikAlani}
                                onPress={() => soruTetikle(item.id)}
                                activeOpacity={0.8}
                            >
                                <Text style={[styles.soruMetni, isOpen && styles.aktifSoruMetni]}>
                                    {item.soru}
                                </Text>
                                {isOpen ? (
                                    <ChevronUp size={18} color="#6366F1" strokeWidth={2.5} />
                                ) : (
                                    <ChevronDown size={18} color="#64748B" strokeWidth={2.2} />
                                )}
                            </TouchableOpacity>

                            {isOpen && (
                                <View style={styles.cevapAlani}>
                                    <Text style={styles.cevapMetni}>{item.cevap}</Text>
                                </View>
                            )}
                        </View>
                    );
                })}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    kapsayici: { flex: 1, backgroundColor: "#F8FAFC" },
    ustBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, marginTop: 8, marginBottom: 24 },
    geriButonu: { width: 40, height: 40, borderRadius: 12, backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#E2E8F0", shadowColor: "#0F172A", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.02, shadowRadius: 4, elevation: 1 },
    markaLogosu: { fontSize: 16, fontWeight: "700", color: "#6366F1", letterSpacing: -0.3 },
    simetriBoslugu: { width: 40 },
    baslikAlani: { paddingHorizontal: 24, marginBottom: 24, alignItems: "center" },
    ikonKutusu: { width: 56, height: 56, borderRadius: 18, backgroundColor: "#EEF2FF", justifyContent: "center", alignItems: "center", marginBottom: 12 },
    anaBaslik: { fontSize: 24, fontWeight: "800", color: "#0F172A", letterSpacing: -0.5, marginBottom: 6 },
    altBaslik: { fontSize: 14, color: "#64748B", fontWeight: "400", textAlign: "center", lineHeight: 20, paddingHorizontal: 20 },
    listeIcerik: { paddingHorizontal: 24, paddingBottom: 40 },
    kart: { backgroundColor: "#FFFFFF", borderRadius: 18, marginBottom: 12, borderWidth: 1, borderColor: "#E2E8F0", overflow: "hidden", shadowColor: "#0F172A", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.01, shadowRadius: 6, elevation: 1 },
    aktifKart: { borderColor: "#C7D2FE", shadowOpacity: 0.03, shadowRadius: 10 },
    kartBaslikAlani: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 18, paddingHorizontal: 20 },
    soruMetni: { fontSize: 15, fontWeight: "600", color: "#1E293B", flex: 1, marginRight: 16 },
    aktifSoruMetni: { color: "#6366F1" },
    cevapAlani: { paddingHorizontal: 20, paddingBottom: 18, borderTopWidth: 1, borderTopColor: "#F1F5F9", paddingTop: 12 },
    cevapMetni: { fontSize: 14, color: "#475569", lineHeight: 22, fontWeight: "400" }
});