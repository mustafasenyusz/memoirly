import { useRouter } from "expo-router";
import { ArrowLeft, Code2, Cpu, GraduationCap, Layout, User } from "lucide-react-native";
import React from "react";
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DeveloperScreen = () => {
    const router = useRouter();

    const DeneyimKarti = ({ ikon: Ikon, baslik, aciklama }: { ikon: any, baslik: string, aciklama: string }) => (
        <View style={styles.kart}>
            <View style={styles.ikonKutusu}>
                <Ikon size={20} color="#6366F1" strokeWidth={2.2} />
            </View>
            <View style={styles.kartMetinAlani}>
                <Text style={styles.kartBaslik}>{baslik}</Text>
                <Text style={styles.kartAciklama}>{aciklama}</Text>
            </View>
        </View>
    );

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

            <ScrollView contentContainerStyle={styles.icerikKapsama} showsVerticalScrollIndicator={false}>
                <View style={styles.profilHero}>
                    <View style={styles.profilAvatarKutusu}>
                        <User size={40} color="#FFFFFF" strokeWidth={2} />
                    </View>
                    <Text style={styles.gelistiriciAdi}>Mustafa Şenyüz</Text>
                    <Text style={styles.gelistiriciUnvan}>Junior React Native Developer</Text>
                </View>

                <View style={styles.bolum}>
                    <Text style={styles.bolumBasligi}>Hakkında</Text>
                    <Text style={styles.biyografiMetni}>
                        Kullanıcı deneyimini ön planda tutan, performanslı ve minimalist mobil uygulamalar geliştirmeye odaklanan bir yazılım geliştiriciyim. 
                        Memoirly, zihinsel sadeliği ve dijital gizliliği savunma vizyonumun bir parçası olarak hayat bulmuştur.
                    </Text>
                </View>

                <View style={styles.bolum}>
                    <Text style={styles.bolumBasligi}>Teknik Odak ve Mühendislik</Text>
                    
                    <DeneyimKarti 
                        ikon={Layout} 
                        baslik="Mobil Mimari" 
                        aciklama="TypeScript, React Native ve Expo Router ekosistemleri ile modern platform çözümleri."
                    />

                    <DeneyimKarti 
                        ikon={Cpu} 
                        baslik="Durum Yönetimi" 
                        aciklama="Redux Toolkit mimarisi sayesinde optimize edilmiş, kararlı ve öngörülebilir veri akışları."
                    />

                    <DeneyimKarti 
                        ikon={Code2} 
                        baslik="Veri Güvenliği" 
                        aciklama="Kullanıcı verilerinin tamamen cihaz üzerinde saklandığı yerel depolama entegrasyonları."
                    />

                    <DeneyimKarti 
                        ikon={GraduationCap} 
                        baslik="Akademik Geçmiş" 
                        aciklama="Karamanoğlu Mehmetbey Üniversitesi Bilgisayar Programcılığı bölümü teorik ve pratik temelleri."
                    />
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerYazisi}>
                        Fikirleri temiz satırlara ve kararlı kod bloklarına dönüştürüyoruz.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    kapsayici: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },
    ustBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 24,
        marginTop: 8,
        marginBottom: 8,
    },
    geriButonu: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    markaLogosu: {
        fontSize: 16,
        fontWeight: "700",
        color: "#6366F1",
    },
    simetriBoslugu: {
        width: 40,
    },
    icerikKapsama: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    profilHero: {
        alignItems: "center",
        marginTop: 32,
        marginBottom: 36,
    },
    profilAvatarKutusu: {
        width: 88,
        height: 88,
        borderRadius: 28,
        backgroundColor: "#0F172A",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    gelistiriciAdi: {
        fontSize: 24,
        fontWeight: "800",
        color: "#0F172A",
        letterSpacing: -0.5,
    },
    gelistiriciUnvan: {
        fontSize: 14,
        color: "#6366F1",
        fontWeight: "600",
        marginTop: 4,
    },
    bolum: {
        marginBottom: 32,
    },
    bolumBasligi: {
        fontSize: 14,
        fontWeight: "700",
        color: "#94A3B8",
        textTransform: "uppercase",
        letterSpacing: 0.8,
        marginBottom: 16,
    },
    biyografiMetni: {
        fontSize: 15,
        color: "#475569",
        lineHeight: 24,
        fontWeight: "400",
    },
    kart: {
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        padding: 18,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        marginBottom: 12,
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.01,
        shadowRadius: 6,
        elevation: 1,
    },
    ikonKutusu: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#EEF2FF",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },
    kartMetinAlani: {
        flex: 1,
        justifyContent: "center",
    },
    kartBaslik: {
        fontSize: 15,
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: 3,
    },
    kartAciklama: {
        fontSize: 13,
        color: "#64748B",
        lineHeight: 18,
    },
    footer: {
        alignItems: "center",
        marginTop: 12,
        paddingVertical: 16,
    },
    footerYazisi: {
        fontSize: 13,
        color: "#94A3B8",
        fontStyle: "italic",
        textAlign: "center",
    },
});

export default DeveloperScreen;