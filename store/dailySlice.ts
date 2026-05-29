import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface GunlukTipi {
    id: string;
    tarih: string;
    icerik: string;
    yazan_id: string;
}

interface GunlukDurumu {
    tumGunlukler: GunlukTipi[];
}

const initialState: GunlukDurumu = {
    tumGunlukler: []
};

const dailySlice = createSlice({
    name: "daily", 
    initialState,
    reducers: {
        gunlukEKLE: {
            reducer: (state, action: PayloadAction<GunlukTipi>) => {
                state.tumGunlukler.push(action.payload);
            },
            prepare: (icerik: string, yazanId: string) => {
                return {
                    payload: {
                        id: Date.now().toString(),
                        tarih: new Date().toISOString(),
                        icerik: icerik,
                        yazan_id: yazanId
                    }
                };
            }
        },
        gunlukSil: (state, action: PayloadAction<string>) => {
            state.tumGunlukler = state.tumGunlukler.filter((bul) => bul.id !== action.payload);
            console.log("Günlük silindi, id:", action.payload);
        },
        gunlukGUNCELLE: (state, action: PayloadAction<{ id: string; yeniIcerik: string }>) => {
            const gunlukSec = state.tumGunlukler.find((sec) => sec.id === action.payload.id);
            if (gunlukSec) {
                gunlukSec.icerik = action.payload.yeniIcerik;
                console.log("İçerik güncellendi");
            }
        }
    }
});

export const { gunlukEKLE, gunlukGUNCELLE, gunlukSil } = dailySlice.actions;
export default dailySlice.reducer;