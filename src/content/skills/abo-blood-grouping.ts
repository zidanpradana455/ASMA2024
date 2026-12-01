// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "abo-blood-grouping",
      "title": "ABO Blood Grouping",
      "scenario": "Pemeriksaan golongan darah ABO pada pasien untuk keperluan diagnostik atau persiapan transfusi darah.",
      "tasks": [
        "Lakukan informed consent dan persiapan alat!",
        "Lakukan pemeriksaan golongan darah ABO dengan metode slide!",
        "Interpretasikan hasil pemeriksaan golongan darah!",
        "Sampaikan hasil kepada penguji!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Persiapan dan Identifikasi Pasien/Sampel",
          "competency": "Pemeriksaan Lanjutan",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan identifikasi pasien/sampel dan tidak menyiapkan alat pemeriksaan.",
            "1": "Peserta ujian melakukan identifikasi pasien/sampel atau menyiapkan alat pemeriksaan tetapi tidak lengkap.",
            "2": "Peserta ujian melakukan identifikasi pasien/sampel dan menyiapkan alat pemeriksaan dengan cukup lengkap tetapi kurang sistematis",
            "3": "Peserta ujian melakukan identifikasi pasien/sampel dengan benar serta menyiapkan alat dan bahan pemeriksaan secara lengkap, benar, dan sistematis."
          }
        },
        {
          "id": "i2",
          "name": "Prosedur Pemeriksaan Golongan Darah ABO",
          "competency": "Pemeriksaan Lanjutan",
          "weight": 4,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan prosedur pemeriksaan yang sesuai.",
            "1": "Peserta ujian melakukan teknik prosedur pemeriksaan namun banyak teknik tidak tepat atau tidak lengkap.",
            "2": "Peserta ujian melakukan prosedur pemeriksaan dengan cukup benar dan lengkap tetapi kurang sistematis atau terdapat kesalahan kecil.",
            "3": "Peserta ujian melakukan prosedur pemeriksaan golongan darah ABO secara lengkap, sistematis, menggunakan teknik yang benar, serta menerapkan cuci tangan dan keselamatan kerja laboratorium."
          }
        },
        {
          "id": "i3",
          "name": "Interpretasi Hasil Pemeriksaan",
          "competency": "Pemeriksaan Lanjutan",
          "weight": 4,
          "descriptors": {
            "0": "Peserta ujian salah menginterpretasikan hasil aglutinasi.",
            "1": "Peserta ujian dapat membaca sebagian hasil aglutinasi tetapi interpretasi golongan darah tidak tepat atau tidak lengkap.",
            "2": "Peserta ujian menginterpretasikan hasil pemeriksaan dengan benar tetapi penjelasan hasil kurang lengkap.",
            "3": "Peserta ujian menginterpretasikan seluruh hasil aglutinasi dengan tepat dan menentukan golongan darah ABO/Rhesus secara benar serta menjelaskan hasil dengan baik."
          }
        },
        {
          "id": "i4",
          "name": "Tindak Lanjut dan Edukasi",
          "competency": "Komunikasi dan Edukasi sederhana",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak memberikan edukasi atau tindak lanjut.",
            "1": "Peserta ujian memberikan edukasi/tindak lanjut tetapi tidak lengkap atau kurang sesuai.",
            "2": "Peserta ujian memberikan edukasi dan tindak lanjut yang cukup sesuai tetapi kurang sistematis.",
            "3": "Peserta ujian memberikan edukasi dan tindak lanjut secara lengkap, jelas, dan profesional mengenai hasil pemeriksaan serta pentingnya pemeriksaan"
          }
        },
        {
          "id": "i5",
          "name": "Komunikasi",
          "competency": "Komunikasi dan Edukasi sederhana",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak menunjukkan komunikasi yang baik kepada pasien/penguji.",
            "1": "Peserta ujian menunjukkan sebagian kemampuan komunikasi dasar.",
            "2": "Peserta ujian menunjukkan komunikasi yang baik tetapi belum konsisten selama pemeriksaan.",
            "3": "Peserta ujian menunjukkan komunikasi yang baik, sopan, empatik, mampu menjelaskan prosedur dan hasil pemeriksaan dengan jelas serta melibatkan pasien dalam komunikasi dua arah."
          }
        },
        {
          "id": "i6",
          "name": "Keselamatan dan Kemungkinan Sumber Kesalahan",
          "competency": "Perilaku Profesional",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menjelaskan prinsip keselamatan transfusi maupun sumber kesalahan pemeriksaan.",
            "1": "Peserta ujian menyebutkan sebagian prinsip keselamatan transfusi atau sumber kesalahan pemeriksaan.",
            "2": "Peserta ujian menjelaskan prinsip keselamatan transfusi dan beberapa sumber kesalahan pemeriksaan dengan cukup baik.",
            "3": "Peserta ujian menjelaskan prinsip keselamatan transfusi secara lengkap serta mampu menyebutkan kemungkinan sumber kesalahan pemeriksaan"
          }
        },
        {
          "id": "i7",
          "name": "Perilaku profesional",
          "competency": "Perilaku Profesional",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak bekerja hati-hati dan teliti, tidak menerapkan kewaspadaan standar maupun keselamatan kerja laboratorium, serta menunjukkan sikap yang tidak profesional selama pemeriksaan..",
            "1": "Peserta ujian bekerja cukup hati-hati namun belum konsisten dalam menerapkan kewaspadaan standar, keselamatan kerja laboratorium, atau sikap profesional selama pemeriksaan.",
            "2": "Peserta ujian bekerja hati-hati dan teliti serta menerapkan sebagian besar prinsip kewaspadaan standar dan keselamatan kerja laboratorium, namun masih terdapat kekurangan kecil dalam sikap profesional atau prosedur kerja.",
            "3": "Peserta ujian bekerja hati-hati dan teliti, menerapkan kewaspadaan standar dan keselamatan kerja laboratorium dengan baik, serta menunjukkan sikap profesional selama pemeriksaan."
          }
        }
      ],
      "cases": [
        {
          "id": "abo-a",
          "title": "Persiapan transfusi pasien anemia",
          "prompt": "Perempuan 28 tahun dengan anemia direncanakan transfusi. Lakukan pemeriksaan golongan darah ABO metode slide dan interpretasikan hasilnya.",
          "diagnosis": "Golongan darah A",
          "patient": {
            "Identitas dan pembuka": "Ny. Rina, 28 tahun. \"Saya diminta periksa golongan darah sebelum transfusi, Dok.\"",
            "Sikap aktor": "Kooperatif tetapi takut jarum. Bersedia setelah tujuan, prosedur, risiko tidak nyaman, dan persetujuan dijelaskan.",
            "Jika ditanya": [
              "Belum pernah mengetahui golongan darah.",
              "Belum pernah transfusi atau mengalami reaksi transfusi.",
              "Tidak memiliki riwayat pingsan saat melihat darah."
            ]
          },
          "itemNotes": {
            "i1": "Siapkan slide/object glass, reagen anti-A, anti-B, anti-AB, lancet, kapas alkohol, sarung tangan, dan pengaduk terpisah untuk setiap reagen.",
            "i2": "Teteskan darah pada slide, tambahkan reagen anti-A, anti-B, dan anti-AB, campur menggunakan pengaduk yang berbeda, lalu amati ada atau tidaknya aglutinasi.",
            "i3": "Hasil simulasi: anti-A terjadi aglutinasi, anti-B tidak terjadi aglutinasi, dan anti-AB terjadi aglutinasi. Interpretasi: golongan darah A.",
            "i5": "Sampaikan tujuan pemeriksaan, lokasi dan tata cara pengambilan sampel, risiko ketidaknyamanan, kemudian minta persetujuan tindakan secara lisan.",
            "i7": "Menilai permintaan izin, kehati-hatian, kenyamanan pasien, urutan tindakan, penghormatan terhadap pasien, dan kemampuan mengenali keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik ABO blood grouping.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;
