import { useRouter } from "expo-router";
import { ArrowLeft, Code2, Heart, ShieldCheck, Zap } from "lucide-react-native";
import React from "react";
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AboutScreen = () => {
    const router = useRouter();

    const OzellikKarti = ({ ikon: Ikon, baslik, aciklama }: { ikon: any, baslik: string, aciklama: string }) => (
        <View style={styles.ozellikKart}>
            <View style={styles.ozellikIkonKutusu}>
                <Ikon size={22} color="#6366F1" strokeWidth={2.2} />
            </View>
            <View style={styles.ozellikMetinAlani}>
                <Text style={styles.ozellikBaslik}>{baslik}</Text>
                <Text style={styles.ozellikAciklama}>{aciklama}</Text>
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
                <View style={styles.heroAlani}>
                    <View style={styles.logoKutusu}>
                        <Heart size={40} color="#FFFFFF" fill="#FFFFFF" />
                    </View>
                    <Text style={styles.uygulamaAdi}>Memoirly</Text>
                    <Text style={styles.versiyonMetni}>Versiyon 1.0.0  </Text>
                </View>

                <View style={styles.hikayeAlani}>
                    <Text style={styles.bolumBasligi}>Vizyonumuz</Text>
                    <Text style={styles.hikayeMetni}>
                        Memoirly, dijital gürültünün, bildirim akışlarının ve sonsuz kaydırmaların ortasında, insanın kendi içine dönebilmesi için tasarlanmış özel bir dijital limandır. 
                        Modern dünyanın getirdiği zihinsel kalabalığı bir kenara bırakıp, günün sonunda sadece kendi satırlarınla baş başa kalmanı hedefliyoruz.
                    </Text>
                    <Text style={styles.hikayeMetni}>
                        Anlamlı anları ölümsüzleştirmek, duyguları serbest bırakmak ve geçmişin izlerini saf, yalın ve tamamen güvenli bir ortamda incelemek her insanın hakkıdır. 
                        Memoirly, zihnini özgür bırakman ve derin karakter yolculuğunu kelimelere dökmen için en minimalist araçları bir araya getirir.
                    </Text>
                </View>

                <View style={styles.ozelliklerListesi}>
                    <OzellikKarti 
                        ikon={ShieldCheck} 
                        baslik="Gizlilik Odaklı" 
                        aciklama="Verilerin cihazından asla dışarı çıkmaz. Bulut yedeklemesi bile opsiyoneldir."
                    />
                    <OzellikKarti 
                        ikon={Zap} 
                        baslik="Işık Hızında" 
                        aciklama="Minimalist mimari sayesinde en eski cihazlarda bile takılmadan çalışır."
                    />
                    <OzellikKarti 
                        ikon={Code2} 
                        baslik="Modern Teknoloji" 
                        aciklama="En güncel React Native ve Redux Toolkit standartları ile geliştirildi."
                    />
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerYazisi}>
                        Geleceğin anılarını bugünden yazmaya devam et.
                    </Text>
                    <Text style={styles.tasarimciYazisi}>From Mustafa Şenyüz</Text>
                    <Text style={styles.telifYazisi}>© 2026 Memoirly. Tüm hakları saklıdır.</Text>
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
    heroAlani: {
        alignItems: "center",
        marginTop: 32,
        marginBottom: 40,
    },
    logoKutusu: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: "#6366F1",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
        shadowColor: "#6366F1",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
    },
    uygulamaAdi: {
        fontSize: 28,
        fontWeight: "800",
        color: "#0F172A",
        letterSpacing: -0.5,
    },
    versiyonMetni: {
        fontSize: 13,
        color: "#94A3B8",
        marginTop: 4,
        fontWeight: "600",
    },
    hikayeAlani: {
        marginBottom: 32,
    },
    bolumBasligi: {
        fontSize: 18,
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: 12,
    },
    hikayeMetni: {
        fontSize: 15,
        color: "#475569",
        lineHeight: 24,
        fontWeight: "400",
        marginBottom: 12,
    },
    ozelliklerListesi: {
        gap: 16,
        marginBottom: 40,
    },
    ozellikKart: {
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    ozellikIkonKutusu: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: "#F5F3FF",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16,
    },
    ozellikMetinAlani: {
        flex: 1,
    },
    ozellikBaslik: {
        fontSize: 15,
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: 4,
    },
    ozellikAciklama: {
        fontSize: 13,
        color: "#64748B",
        lineHeight: 18,
    },
    footer: {
        alignItems: "center",
        paddingVertical: 20,
    },
    footerYazisi: {
        fontSize: 14,
        color: "#64748B",
        fontStyle: "italic",
        textAlign: "center",
        marginBottom: 12,
    },
    tasarimciYazisi: {
        fontSize: 14,
        fontWeight: "700",
        color: "#0F172A",
        letterSpacing: 0.2,
        marginBottom: 4,
    },
    telifYazisi: {
        fontSize: 12,
        color: "#CBD5E1",
        fontWeight: "500",
    },
});

export default AboutScreen;