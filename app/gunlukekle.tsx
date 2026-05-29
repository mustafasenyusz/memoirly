import { gunlukEKLE } from "@/store/dailySlice";
import { RootState } from "@/store/store";
import { useRouter } from "expo-router";
import { ArrowLeft, Smile } from 'lucide-react-native';
import React, { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from "react-redux";

const GunlukEkleScreen = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [icerik, setIcerik] = useState("");
    const aktifKullaniciId = useSelector((state: RootState) => state.user.aktifKullanici?.id);

    const handleEkle = () => {
        if (!icerik.trim()) {
            Alert.alert("Hata", "Lütfen kaydetmeden önce bir şeyler yazın. Boş günlük kaydedilemez.");
            return;
        }

        if (!aktifKullaniciId) {
            Alert.alert("Hata", "Kullanıcı oturumu bulunamadı, lütfen tekrar giriş yapın.");
            return;
        }

        dispatch(gunlukEKLE(icerik, aktifKullaniciId));
        
        Alert.alert("Deftere İşlendi", "Anın başarıyla Memoirly hafızasına kaydedildi.", [
            { text: "Tamam", onPress: () => router.back() }
        ]);
    };

    return (
        <SafeAreaView style={styles.kapsayici}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.esnek}>
                <ScrollView contentContainerStyle={styles.icerikKapsama} showsVerticalScrollIndicator={false}>
                    <View style={styles.ustBar}>
                        <TouchableOpacity style={styles.geriButonu} onPress={() => router.back()} activeOpacity={0.7}>
                            <ArrowLeft size={22} color="#0F172A" strokeWidth={2.5} />
                        </TouchableOpacity>
                        <Text style={styles.markaLogosu}>Memoirly</Text>
                        <View style={styles.boslukDikiz} />
                    </View>
                    
                    <View style={styles.baslikGrubu}>
                        <Text style={styles.ustBaslik}>Yeni Hikaye</Text>
                        <Text style={styles.anaBaslik}>Bugün neler yaşandı?</Text>
                        <Text style={styles.altBaslik}>Anıların, senin iznin olmadan asla gün yüzüne çıkmayacak şifreli alanda saklanır.</Text>
                    </View>
                    
                    <View style={styles.inputKarti}>
                        <TextInput
                            style={styles.girdi}
                            placeholder="Zihnindekileri buraya özgürce dök..."
                            placeholderTextColor="#94A3B8"
                            multiline
                            value={icerik}
                            onChangeText={setIcerik}
                            selectionColor="#6366F1"
                        />
                        <View style={styles.inputAltBar}>
                            <View style={styles.durumGrubu}>
                                <Smile size={18} color="#64748B" />
                                <Text style={styles.durumYazisi}>Güvenli Bağlantı</Text>
                            </View>
                            <Text style={styles.karakterSayaci}>{icerik.length} karakter</Text>
                        </View>
                    </View>
                    
                    <TouchableOpacity style={styles.buton} onPress={handleEkle} activeOpacity={0.9}>
                        <Text style={styles.butonYazi}>Anıyı Mühürle & Kaydet</Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    kapsayici: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    esnek: {
        flex: 1,
    },
    icerikKapsama: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    ustBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 32,
    },
    geriButonu: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    markaLogosu: {
        fontSize: 16,
        fontWeight: '700',
        color: '#6366F1',
        letterSpacing: -0.3,
    },
    boslukDikiz: {
        width: 40,
    },
    baslikGrubu: {
        marginBottom: 28,
    },
    ustBaslik: {
        fontSize: 13,
        color: '#6366F1',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    anaBaslik: {
        fontSize: 28,
        fontWeight: '800',
        color: '#0F172A',
        letterSpacing: -0.5,
        marginBottom: 8,
    },
    altBaslik: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
        fontWeight: '400',
    },
    inputKarti: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        padding: 20,
        marginBottom: 24,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 12,
        elevation: 2,
    },
    girdi: {
        height: 240,
        textAlignVertical: 'top',
        fontSize: 16,
        color: '#1E293B',
        lineHeight: 24,
    },
    inputAltBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingTop: 14,
        marginTop: 10,
    },
    durumGrubu: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    durumYazisi: {
        fontSize: 13,
        color: '#64748B',
        fontWeight: '500',
    },
    karakterSayaci: {
        fontSize: 12,
        color: '#94A3B8',
        fontWeight: '500',
    },
    buton: {
        backgroundColor: '#0F172A',
        paddingVertical: 16,
        borderRadius: 18,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    butonYazi: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 16,
        letterSpacing: -0.2,
    },
});

export default GunlukEkleScreen;