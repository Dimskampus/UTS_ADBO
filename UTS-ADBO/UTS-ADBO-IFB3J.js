// --- 1. KELAS UTAMA (PARENT CLASS) ---
// Kelas ini mendefinisikan aturan paling dasar: Cek Kuota
class Cuti {
    constructor(jenis, kuotaMax) {
        this.jenis = jenis;
        this.kuotaMax = kuotaMax;
    }

    // METODE DASAR: Cek Kuota
    validasi(hariDiajukan, sisaKuotaKaryawan) {
        console.log(`- Mengecek Kuota Cuti ${this.jenis}...`);
        
        if (sisaKuotaKaryawan >= hariDiajukan) {
            return { success: true, message: `Kuota ${this.jenis} CUKUP.` };
        } else {
            return { success: false, message: `Kuota Anda TIDAK CUKUP untuk mengajukan ${this.jenis} ini.` };
        }
    }
}

// --- 2. KELAS ANAK (INHERITANCE) ---

// Kelas A: Cuti Tahunan - Menggunakan aturan dasar
class CutiTahunan extends Cuti {
    constructor() {
        // Mewarisi (Inheritance) Cuti dengan kuota 12
        super("Tahunan", 12); 
    }
}

// Kelas B: Cuti Sakit - Menambahkan aturan khusus (Polymorphism)
class CutiSakit extends Cuti {
    constructor() {
        // Mewarisi (Inheritance) Cuti dengan kuota 2
        super("Sakit", 2); 
    }

    // METODE KHUSUS: Menimpa (Override) validasi()
    // Ini adalah contoh Polymorphism (Perilaku berbeda dari nama yang sama)
    validasi(hariDiajukan, sisaKuotaKaryawan, perluSurat = true) {
        
        // Cek Kuota dulu (menggunakan aturan dari Parent Class)
        const hasilCekKuota = super.validasi(hariDiajukan, sisaKuotaKaryawan);
        if (!hasilCekKuota.success) {
            return hasilCekKuota; // Jika kuota gagal, langsung tolak
        }

        // Aturan tambahan Cuti Sakit (Contoh Polymorphism)
        if (hariDiajukan > 1 && perluSurat) {
            return { success: false, message: "Cuti Sakit > 1 hari wajib melampirkan surat dokter. (DITOLAK)" };
        }
        
        // Jika kuota cukup dan semua aturan khusus terpenuhi
        return { success: true, message: `Pengajuan ${this.jenis} BERHASIL dan disetujui.` };
    }
}

// --- 3. DEMO PENGUJIAN ---
const kuotaKaryawan = { "Tahunan": 12, "Sakit": 2 };

// 1. Objek Cuti Tahunan (Menggunakan aturan dasar)
const tahunan = new CutiTahunan();
console.log(`\n--- Uji Cuti Tahunan ---`);
let hasil1 = tahunan.validasi(5, kuotaKaryawan.Tahunan);
console.log(`Hasil Akhir: ${hasil1.message}`);

// 2. Objek Cuti Sakit (Polymorphism)
const sakit = new CutiSakit();
console.log(`\n--- Uji Cuti Sakit ---`);

// Skenario A: Gagal Kuota (Menggunakan Inheritance)
let hasil2a = sakit.validasi(3, kuotaKaryawan.Sakit); 
console.log(`Hasil Akhir: ${hasil2a.message}`); 

// Skenario B: Gagal Surat Dokter (Menggunakan Polymorphism)
// Di sini kita panggil validasi(), tapi aturan CutiSakit yang dijalankan
let hasil2b = sakit.validasi(2, kuotaKaryawan.Sakit, true); 
console.log(`Hasil Akhir: ${hasil2b.message}`);