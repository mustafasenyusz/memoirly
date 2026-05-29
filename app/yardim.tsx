import { useRouter } from "expo-router";
import { ArrowLeft, ChevronRight, LifeBuoy, Mail, MessageSquare, ShieldAlert } from "lucide-react-native";
import React from "react";
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SupportScreen = () => {
    const router = useRouter();

    const destekEpostasiGonder = () => {
        Alert.alert(
            "Destek Talebi",
            "Destek ekibimizle iletişime geçmek için destek@memoirly.app adresine e-posta gönderebilirsiniz.",
            [{ text: "Tamam", style: "default" }]
        );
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
                    <LifeBuoy size={28} color="#6366F1" strokeWidth={2.2} />
                </View>
                <Text style={styles.anaBaslik}>Destek Merkezi</Text>
                <Text style={styles.altBaslik}>
                    Bir sorun mu yaşıyorsunuz yoksa bir öneriniz mi var? Size yardımcı olmak için buradayız.
                </Text>
            </View>

            <ScrollView contentContainerStyle={styles.listeIcerik} showsVerticalScrollIndicator={false}>
                <View style={styles.bolum}>
                    <Text style={styles.bolumBasligi}>Hızlı Çözümler</Text>
                    
                    <TouchableOpacity 
                        style={styles.yonlendirmeKarti} 
                        activeOpacity={0.8}
                        onPress={() => router.push("/sss")}
                    >
                        <View style={styles.kartSol}>
                            <View style={[styles.kartIkonKutusu, { backgroundColor: "#EEF2FF" }]}>
                                <MessageSquare size={20} color="#6366F1" />
                            </View>
                            <View>
                                <Text style={styles.kartBaslik}>Sık Sorulan Sorular</Text>
                                <Text style={styles.kartAciklama}>Aklınıza takılan temel soruların cevapları</Text>
                            </View>
                        </View>
                        <ChevronRight size={16} color="#94A3B8" />
                    </TouchableOpacity>
                </View>

                <View style={styles.bolum}>
                    <Text style={styles.bolumBasligi}>Bizimle İletişime Geçin</Text>

                    <TouchableOpacity 
                        style={styles.yonlendirmeKarti} 
                        activeOpacity={0.8}
                        onPress={destekEpostasiGonder}
                    >
                        <View style={styles.kartSol}>
                            <View style={[styles.kartIkonKutusu, { backgroundColor: "#ECFDF5" }]}>
                                <Mail size={20} color="#10B981" />
                            </View>
                            <View>
                                <Text style={styles.kartBaslik}>E-posta İle Ulaşın</Text>
                                <Text style={styles.kartAciklama}>Sorun bildirin veya geri bildirim gönderin</Text>
                            </View>
                        </View>
                        <ChevronRight size={16} color="#94A3B8" />
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.yonlendirmeKarti} 
                        activeOpacity={0.8}
                        onPress={() => Alert.alert("Hata Bildirimi", "Hata detaylarını destek@memoirly.app adresine ekran görüntüsüyle birlikte iletebilirsiniz.")}
                    >
                        <View style={styles.kartSol}>
                            <View style={[styles.kartIkonKutusu, { backgroundColor: "#FEF2FF" }]}>
                                <ShieldAlert size={20} color="#D946EF" />
                            </View>
                            <View>
                                <Text style={styles.kartBaslik}>Hata veya Açık Bildirin</Text>
                                <Text style={styles.kartAciklama}>Uygulamada ters giden durumları bize aktarın</Text>
                            </View>
                        </View>
                        <ChevronRight size={16} color="#94A3B8" />
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerYazisi}>En geç 24 saat içinde dönüş yapmaya özen gösteriyoruz.</Text>
                    <Text style={styles.telifYazisi}>Memoirly Destek Ekibi</Text>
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
        marginBottom: 24,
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
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.02,
        shadowRadius: 4,
        elevation: 1,
    },
    markaLogosu: {
        fontSize: 16,
        fontWeight: "700",
        color: "#6366F1",
        letterSpacing: -0.3,
    },
    simetriBoslugu: {
        width: 40,
    },
    baslikAlani: {
        paddingHorizontal: 24,
        marginBottom: 32,
        alignItems: "center",
    },
    ikonKutusu: {
        width: 56,
        height: 56,
        borderRadius: 18,
        backgroundColor: "#EEF2FF",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },
    anaBaslik: {
        fontSize: 24,
        fontWeight: "800",
        color: "#0F172A",
        letterSpacing: -0.5,
        marginBottom: 6,
    },
    altBaslik: {
        fontSize: 14,
        color: "#64748B",
        fontWeight: "400",
        textAlign: "center",
        lineHeight: 20,
        paddingHorizontal: 20,
    },
    listeIcerik: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    bolum: {
        marginBottom: 28,
    },
    bolumBasligi: {
        fontSize: 14,
        fontWeight: "700",
        color: "#64748B",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginBottom: 12,
        paddingLeft: 4,
    },
    yonlendirmeKarti: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        marginBottom: 12,
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.01,
        shadowRadius: 6,
        elevation: 1,
    },
    kartSol: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        flex: 1,
    },
    kartIkonKutusu: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    kartBaslik: {
        fontSize: 15,
        fontWeight: "600",
        color: "#1E293B",
        marginBottom: 2,
    },
    kartAciklama: {
        fontSize: 12,
        color: "#64748B",
    },
    footer: {
        alignItems: "center",
        marginTop: 20,
        paddingVertical: 20,
    },
    footerYazisi: {
        fontSize: 13,
        color: "#94A3B8",
        textAlign: "center",
        marginBottom: 4,
    },
    telifYazisi: {
        fontSize: 12,
        color: "#6366F1",
        fontWeight: "600",
    },
});

export default SupportScreen;