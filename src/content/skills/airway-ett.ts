// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "airway-management",
      "title": "Advance Airway Management (ET Tube)",
      "scenario": "Pasien memerlukan penanganan jalan napas lanjut dengan intubasi endotrakeal (ET Tube).",
      "tasks": [
        "Periksa semua peralatan tata laksana jalan napas lanjut!",
        "Lakukan persiapan pasien!",
        "Lakukan intubasi pipa endotrakeal dengan teknik yang tepat!",
        "Konfirmasi posisi pipa endotrakeal!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Tindakan klinis dasar",
          "weight": 5,
          "descriptors": {
            "0": "Peserta ujian melakukan langkah intubasi pipa ET dengan tidak urut, tidak lengkap, dan teknik tidak tepat\nATAU\nPeserta ujian tidak berhasil memasang ET sama sekali.",
            "1": "Peserta ujian melakukan langkah intubasi pipa ET dengan urut tetapi tidak lengkap dan teknik tidak tepat..",
            "2": "Peserta ujian melakukan langkah berikut dengan urut, lengkap, tetapi teknik tidak tepat:\n1) Memeriksa semua peralatan tata laksana jalan napas lanjut\n2) Menghubungkan bilah laringoskop dengan gagang laringoskop dan memastikan lampu menyala.\n3) Mengembangkan cuff pipa endotrakeal, memastikan balon tidak bocor, dan mengempiskannya kembali.\n4) Memilih ukuran pipa endotrakeal yang sesuai.\n5) Memeriksa kemungkinan fraktur tulang belakang servikal.\n6) Membuka jalan napas menggunakan triple airway maneuver.\n7) Melakukan pengambilan benda asing atau penyedotan cairan dari rongga mulut, jika ada.\n8) Memberikan ventilasi dengan oksigen 100% menggunakan Bag-Valve-Mask selama 2-3 menit.\n9) Menempatkan kepala pasien di posisi yang tepat.\n10) Membuka mulut pasien dengan tangan kanan.\n11) Memegang laringoskop dengan tangan kiri.\n12) Memasukkan laringoskop secara lembut di sisi kanan mulut pasien dan menggeser lidah pasien ke sisi kiri.\n13) Memasukkan bilah laringoskop sampai dasar lidah.\n14) Melihat epiglotis dan menempatkan ujung bilah laringoskop di valekula.\n15) Mengangkat laringoskop dan melihat langsung plika vokalis.\n16) Memasukkan pipa endotrakeal melalui sudut kanan mulut sampai masuk ke dalam trakea melalui plika vokalis.\n17) Mengembangkan cuff pipa endotrakeal dengan udara yang cukup.\n18) Memeriksa penempatan pipa endotrakeal dengan melihat pengembangan dinding dada saat ventilasi dengan Bag-Valve-Mask.\n19) Melakukan auskultasi di daerah:\nRegio epigastrium\nApeks paru kanan dan kiri\nBasal paru kanan dan kiri\n20) Melakukan fiksasi pipa endotrakeal dengan plester.",
            "3": "Peserta ujian melakukan langkah berikut dengan urut, lengkap, dan teknik tepat:\n1) Memeriksa semua peralatan tata laksana jalan napas lanjut\n2) Menghubungkan bilah laringoskop dengan gagang laringoskop dan memastikan lampu menyala.\n3) Mengembangkan cuff pipa endotrakeal, memastikan balon tidak bocor, dan mengempiskannya kembali.\n4) Memilih ukuran pipa endotrakeal yang sesuai.\n5) Memeriksa kemungkinan fraktur tulang belakang servikal.\n6) Membuka jalan napas menggunakan triple airway maneuver.\n7) Melakukan pengambilan benda asing atau penyedotan cairan dari rongga mulut, jika ada.\n8) Memberikan ventilasi dengan oksigen 100% menggunakan Bag-Valve-Mask selama 2-3 menit.\n9) Menempatkan kepala pasien di posisi yang tepat.\n10) Membuka mulut pasien dengan tangan kanan.\n11) Memegang laringoskop dengan tangan kiri.\n12) Memasukkan laringoskop secara lembut di sisi kanan mulut pasien dan menggeser lidah pasien ke sisi kiri.\n13) Memasukkan bilah laringoskop sampai dasar lidah.\n14) Melihat epiglotis dan menempatkan ujung bilah laringoskop di valekula.\n15) Mengangkat laringoskop dan melihat langsung plika vokalis.\n16) Memasukkan pipa endotrakeal melalui sudut kanan mulut sampai masuk ke dalam trakea melalui plika vokalis.\n17) Mengembangkan cuff pipa endotrakeal dengan udara yang cukup.\n18) Memeriksa penempatan pipa endotrakeal dengan melihat pengembangan dinding dada saat ventilasi dengan Bag-Valve-Mask.\n19) Melakukan auskultasi di daerah:\nRegio epigastrium\nApeks paru kanan dan kiri\nBasal paru kanan dan kiri\n20) Melakukan fiksasi pipa endotrakeal dengan plester."
          }
        },
        {
          "id": "i2",
          "name": "Perilaku profesional",
          "weight": 1,
          "descriptors": {
            "0": "Melakukan 1 hal di bawah ini:\n1) Membahayakan pasien dan diri sendiri/tim.\n2) Tidak memahami prioritas tindakan dan tujuan.\n3) Tidak merujuk/konsultasi pada ahli bila diperlukan (setelah pemasangan)",
            "1": "Melakukan 1 hal di bawah ini:\n1) Melakukan dengan hati-hati dan teliti agar tidak membahayakan pasien & diri sendiri/tim.\n2) Melakukan tindakan sesuai prioritas.\n3) Mengetahui keterbatasan dengan merujuk atau konsultasi ahli (Sp.An) bila perlu (setelah pemasangan)",
            "2": "Melakukan 2 hal di bawah ini:\n1) Melakukan dengan hati-hati dan teliti agar tidak membahayakan pasien & diri sendiri/tim.\n2) Melakukan tindakan sesuai prioritas.\n3) Mengetahui keterbatasan dengan merujuk atau konsultasi ahli (Sp.An) bila perlu (setelah pemasangan).",
            "3": "Melakukan di bawah ini lengkap:\n1) Melakukan dengan hati-hati dan teliti agar tidak membahayakan pasien & diri sendiri/tim.\n2) Melakukan tindakan sesuai prioritas.\n3) Mengetahui keterbatasan dengan merujuk atau konsultasi ahli (Sp.An) bila perlu (setelah pemasangan)."
          }
        }
      ],
      "cases": [
        {
          "id": "polytrauma",
          "title": "Politrauma dengan obstruksi jalan napas",
          "prompt": "Laki-laki 23 tahun pascakecelakaan tidak sadar, helm retak, napas gasping, gurgling, dan darah keluar dari mulut serta hidung. TD 90/40, nadi 130, RR 30.",
          "diagnosis": "Indikasi intubasi pada trauma kepala",
          "patient": {
            "Peran pasien/manikin": "Tidak sadar, GCS <8, tidak merespons perintah.",
            "Temuan awal": [
              "Gurgling dan darah di orofaring.",
              "Napas cepat dangkal, hipotensi, takikardi.",
              "Kemungkinan cedera servikal."
            ],
            "Respons simulasi": [
              "Saturasi membaik setelah suction dan ventilasi BVM efektif."
            ]
          },
          "itemNotes": {
            "i1": "PERSIAPAN ALAT\n1. Memeriksa seluruh peralatan tata laksana jalan napas lanjut.\n2. Menghubungkan bilah dengan gagang laringoskop dan memastikan lampu menyala.\n3. Mengembangkan cuff pipa endotrakeal, memastikan tidak bocor, lalu mengempiskannya kembali.\n4. Memilih ukuran pipa endotrakeal yang sesuai.\n\nPERSIAPAN PASIEN\n5. Memeriksa kemungkinan fraktur tulang belakang servikal.\n6. Membuka jalan napas menggunakan triple airway maneuver.\n7. Mengambil benda asing atau menyedot cairan dari rongga mulut bila ada.\n8. Memberikan ventilasi dengan oksigen 100% menggunakan Bag-Valve-Mask selama 2-3 menit.\n9. Menempatkan kepala pasien pada posisi yang tepat.\n\nINTUBASI ENDOTRAKEAL\n10. Membuka mulut pasien dengan tangan kanan.\n11. Memegang laringoskop dengan tangan kiri.\n12. Memasukkan laringoskop perlahan dari sisi kanan mulut dan menggeser lidah ke kiri.\n13. Memasukkan bilah laringoskop sampai dasar lidah.\n14. Melihat epiglotis dan menempatkan ujung bilah di valekula.\n15. Mengangkat laringoskop hingga plika vokalis terlihat langsung.\n16. Memasukkan pipa endotrakeal melalui sudut kanan mulut, melewati plika vokalis, hingga ke trakea.\n17. Mengembangkan cuff dengan udara secukupnya.\n\nKONFIRMASI DAN FIKSASI\n18. Memastikan pengembangan dinding dada saat ventilasi dengan Bag-Valve-Mask.\n19. Melakukan auskultasi pada regio epigastrium, apeks paru kanan-kiri, dan basal paru kanan-kiri.\n20. Memfiksasi pipa endotrakeal dengan plester.",
            "i2": "PERILAKU PROFESIONAL\n- Melakukan tindakan dengan hati-hati dan teliti agar tidak membahayakan pasien maupun diri sendiri/tim.\n- Melakukan tindakan sesuai prioritas.\n- Mengetahui keterbatasan dan merujuk atau berkonsultasi kepada ahli anestesi (Sp.An) bila diperlukan setelah pemasangan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik Airway managemen FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;
