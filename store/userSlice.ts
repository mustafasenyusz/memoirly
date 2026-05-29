import { createSlice, PayloadAction } from "@reduxjs/toolkit"

export interface KullaniciTipi {
    id: string,
    kullanici_adi: string,
    sifre: string,
    cinsiyet: string,
    kayit_tarihi: string,
    rol: "admin" | "kullanici"
    telefon_numarasi?: string,
    ad_soyad: string, 
}

interface GirisDurumu {
    aktifKullanici: KullaniciTipi | null
    tumKullanicilar: KullaniciTipi[]
}

const initialState: GirisDurumu = {
    aktifKullanici: null,
    tumKullanicilar: []
}

const userSlice = createSlice({
    name: "KullaniciIslemleri",
    initialState,
    reducers: {
        girisYAP: (state, action: PayloadAction<{ kullanici_adi: string, telefon_numarasi?: string, sifre: string }>) => {
            const KullaniciVarMi = state.tumKullanicilar.find((bul) => 
                (bul.kullanici_adi === action.payload.kullanici_adi || 
                (action.payload.telefon_numarasi && bul.telefon_numarasi === action.payload.telefon_numarasi)) && 
                bul.sifre === action.payload.sifre
            )

            if (KullaniciVarMi) {
                console.log("kullanici var", state.aktifKullanici?.kullanici_adi)
                state.aktifKullanici = KullaniciVarMi
            } else {
                console.log("kullanıcı yok ya da şifre yanliss")
            }
        },
        kayitOL: (state, action: PayloadAction<KullaniciTipi>) => {
            const KontrolEt = state.tumKullanicilar.find((kontrol) => 
                kontrol.kullanici_adi === action.payload.kullanici_adi || 
                (action.payload.telefon_numarasi && kontrol.telefon_numarasi === action.payload.telefon_numarasi)
            )
            if (KontrolEt) {
                console.log("kullanici zaten kayitli")
            } else {
                state.tumKullanicilar.push(action.payload)
                console.log("Kullanici kaydedildi")
            }
        },
        cikisYAP: (state) => {
            state.aktifKullanici = null
        },
        kullaniciSİL: (state, action: PayloadAction<{ id: string }>) => {
            state.tumKullanicilar = state.tumKullanicilar.filter((kalan) => kalan.id !== action.payload.id);
            console.log("Kullanıcı silindi");
            if (state.aktifKullanici?.id === action.payload.id) {
                state.aktifKullanici = null;
                console.log("Kullanıcı silindi ve hesaptan tamamen çıkıldı");
            }
        }
    }
})

export const { girisYAP, cikisYAP, kullaniciSİL, kayitOL } = userSlice.actions
export default userSlice.reducer