// Konten skill pap-smear. Pretest, materi, dan simulasi dari content-src/konten/pap-smear.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Tujuan pap smear adalah …",
      "options": [
        "Menemukan perubahan sel serviks sejak dini",
        "Memastikan kehamilan",
        "Mengobati keputihan",
        "Melihat kondisi indung telur"
      ],
      "answer": 0,
      "explanation": "Pap smear adalah skrining, bukan pengobatan atau diagnosis pasti."
    },
    {
      "id": "q2",
      "question": "Waktu yang kurang tepat untuk pap smear adalah …",
      "options": [
        "Seminggu setelah haid",
        "Saat haid",
        "Pagi hari",
        "Dua minggu setelah haid"
      ],
      "answer": 1,
      "explanation": "Darah haid mengganggu pembacaan sel."
    },
    {
      "id": "q3",
      "question": "Sebelum pap smear, pasien dianjurkan 2 hari tidak …",
      "options": [
        "Makan makanan berlemak dan minum kopi",
        "Berolahraga",
        "Berhubungan seksual dan memakai obat vagina",
        "Minum air putih"
      ],
      "answer": 2,
      "explanation": "Semuanya bisa menutupi atau mengubah sel yang diambil."
    },
    {
      "id": "q4",
      "question": "Spatula diputar di serviks sebanyak …",
      "options": [
        "45°",
        "90°",
        "360°",
        "180°"
      ],
      "answer": 2,
      "explanation": "Pada checklist, spatula diputar 360° dan cytobrush 180°."
    },
    {
      "id": "q5",
      "question": "Setelah dioleskan ke kaca objek, sampel harus …",
      "options": [
        "Segera difiksasi alkohol",
        "Dibiarkan kering semalam",
        "Dicuci dengan air",
        "Dipanaskan di atas api"
      ],
      "answer": 0,
      "explanation": "Sel yang mengering sebelum difiksasi sulit dibaca."
    },
    {
      "id": "q6",
      "question": "Sebelum berbaring, pasien diminta …",
      "options": [
        "Minum banyak",
        "Berpuasa",
        "Membersihkan vagina dengan sabun",
        "Berkemih"
      ],
      "answer": 3,
      "explanation": "Kandung kemih kosong membuat pemeriksaan lebih nyaman."
    },
    {
      "id": "q7",
      "question": "Spekulum dimasukkan dengan cara …",
      "options": [
        "Terbuka sejak awal supaya serviks langsung terlihat",
        "Tertutup, perlahan, lalu dibuka setelah di dalam",
        "Cepat supaya tidak terasa",
        "Mengarah lurus ke atas"
      ],
      "answer": 1,
      "explanation": "Spekulum dikunci setelah serviks terlihat."
    },
    {
      "id": "q8",
      "question": "Pelumas gel sebaiknya dihindari karena …",
      "options": [
        "Membuat spekulum terlalu dingin",
        "Bisa mengganggu hasil sel",
        "Menyebabkan keputihan",
        "Merusak sarung tangan"
      ],
      "answer": 1,
      "explanation": "Spekulum cukup dibasahi air hangat."
    },
    {
      "id": "q9",
      "question": "Faktor risiko utama kanker serviks adalah …",
      "options": [
        "Golongan darah O",
        "Kurang minum",
        "Rambut rontok",
        "Infeksi HPV"
      ],
      "answer": 3,
      "explanation": "Merokok dan daya tahan tubuh rendah membuat infeksi lebih sulit hilang."
    },
    {
      "id": "q10",
      "question": "Terlihat massa serviks yang mudah berdarah. Langkah yang tepat adalah …",
      "options": [
        "Merujuk untuk pemeriksaan lanjutan",
        "Menunggu hasil pap smear normal",
        "Mengulang pap smear tahun depan",
        "Memberi obat keputihan saja"
      ],
      "answer": 0,
      "explanation": "Kelainan yang terlihat perlu diperiksa lebih lanjut walaupun pap smear bisa normal."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "anamnesis",
        "title": "Anamnesis",
        "body": "Pemeriksaan ini bisa membuat pasien malu. Bicaralah tenang dan jelaskan alasan setiap pertanyaan yang sensitif.",
        "keyPoints": [
          "Tanda bahaya: perdarahan setelah berhubungan, di luar haid, atau setelah menopause."
        ],
        "steps": [
          "Beri salam dan perkenalkan diri",
          "Tanyakan nama, umur, dan jumlah anak",
          "Gali keluhan: sejak kapan, warna, bau, gatal, dan perdarahan",
          "Tanyakan penyakit dahulu dan riwayat kanker keluarga",
          "Tanyakan haid, kontrasepsi, dan merokok",
          "Tanyakan yang memperberat dan meringankan"
        ],
        "redFlag": false
      },
      {
        "id": "persetujuan",
        "title": "Penjelasan dan persetujuan",
        "body": "Jelaskan bahwa Anda akan memasukkan alat untuk melihat mulut rahim dan mengusap sedikit selnya. Rasanya kurang nyaman, tetapi singkat. Pasien boleh meminta berhenti kapan saja.\n\nTawarkan pendamping.",
        "steps": [
          "Jelaskan tujuan dan caranya",
          "Jelaskan rasa yang mungkin muncul",
          "Pastikan tidak sedang haid dan syarat 2 hari terpenuhi",
          "Minta persetujuan"
        ],
        "redFlag": false
      },
      {
        "id": "persiapan",
        "title": "Persiapan alat dan pasien",
        "body": "Tulis identitas pada kaca objek sebelum mengambil sampel. Siapkan larutan fiksasi supaya sampel tidak sempat kering.",
        "steps": [
          "Siapkan spekulum, spatula atau cytobrush, dan kaca objek",
          "Siapkan larutan fiksasi dan formulir",
          "Nyalakan lampu",
          "Persilakan pasien berkemih",
          "Bantu pasien ke posisi litotomi dan tutup tubuhnya"
        ],
        "redFlag": false
      },
      {
        "id": "abdomen-luar",
        "title": "Perut dan genitalia luar",
        "body": "Mulai dari perut, lalu cuci tangan dan pakai sarung tangan sebelum memeriksa genitalia. Beri tahu pasien sebelum setiap sentuhan.",
        "steps": [
          "Cuci tangan 6 langkah",
          "Lihat dan raba perut",
          "Cuci tangan dan pakai sarung tangan",
          "Lihat genitalia luar: luka, kemerahan, benjolan",
          "Raba dengan lembut"
        ],
        "redFlag": false
      },
      {
        "id": "spekulum",
        "title": "Pemeriksaan dengan spekulum",
        "body": "Pilih ukuran yang sesuai dan basahi dengan air hangat. Masukkan dalam keadaan tertutup saat pasien menghembuskan napas.",
        "keyPoints": [
          "Normal: merah muda, licin, dan tidak mudah berdarah."
        ],
        "steps": [
          "Buka labia dengan jari",
          "Masukkan spekulum miring, lalu putar perlahan",
          "Buka dan kunci setelah serviks terlihat",
          "Nilai warna, luka, massa, cairan, dan perdarahan"
        ],
        "redFlag": false
      },
      {
        "id": "mengambil-sampel",
        "title": "Mengambil dan memfiksasi sampel",
        "body": "Sel paling penting berasal dari pertemuan bagian luar dan saluran serviks. Usap dengan lembut tetapi merata.",
        "keyPoints": [
          "Checklist menulis alkohol 90%. Di laboratorium umumnya dipakai 95%."
        ],
        "steps": [
          "Masukkan ujung spatula ke kanalis servikalis, putar 360°",
          "Atau masukkan cytobrush, putar 180°",
          "Oleskan tipis dan merata di kaca objek",
          "Segera masukkan ke larutan fiksasi alkohol",
          "Lepas spekulum perlahan"
        ],
        "redFlag": false
      },
      {
        "id": "selesai-edukasi",
        "title": "Merapikan dan edukasi",
        "body": "Bantu pasien duduk dan beri waktu berpakaian sebelum menjelaskan hasil.",
        "keyPoints": [
          "Skrining umumnya diulang tiap 3 tahun bila normal.",
          "Bercak darah sedikit setelah pemeriksaan bisa terjadi."
        ],
        "steps": [
          "Masukkan sarung tangan ke klorin 0,5%",
          "Cuci tangan dan matikan lampu",
          "Jelaskan yang terlihat saat pemeriksaan",
          "Jelaskan hasil keluar sekitar 1 minggu",
          "Anjurkan skrining rutin bila hasilnya normal"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Kesalahan sering terjadi di langkah kecil setelah sampel diambil.",
        "keyPoints": [
          "Tidak meminta pasien berkemih.",
          "Memasukkan spekulum dalam keadaan terbuka.",
          "Memutar spatula kurang dari 360°.",
          "Membiarkan sampel mengering.",
          "Menjanjikan hasil hari itu juga.",
          "Lupa mematikan lampu dan mencuci tangan."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Spekulum",
      "Spatula Ayre atau cytobrush",
      "Kaca objek dan pensil untuk label",
      "Larutan fiksasi alkohol",
      "Formulir sitologi",
      "Sarung tangan dan larutan klorin 0,5%",
      "Lampu pemeriksaan"
    ]
  },
  "simulasi": [
    {
      "id": "keputihan",
      "title": "Keputihan",
      "intro": "Ny. Lina, 38 tahun, punya dua anak, datang karena keputihan dan belum pernah pap smear.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menggali keluhan",
          "narration": "Ny. Lina berbicara pelan.",
          "patient": "“Saya keputihan, Dok, sudah dua minggu.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan warna, bau, gatal, dan perdarahan, lalu riwayat haid, kontrasepsi, merokok, dan keluarga.",
              "feedback": "Tepat. Keputihannya putih, tidak berbau, tidak gatal, dan tidak ada perdarahan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meminta Ny. Lina berbaring.",
              "feedback": "Keluhan dan persetujuannya belum digali.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan warna dan bau keputihan.",
              "feedback": "Penting, tetapi faktor risikonya belum digali.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Meminta persetujuan",
          "narration": "Haid selesai seminggu lalu.",
          "patient": "“Sakit tidak, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Tidak sakit sama sekali.”",
              "feedback": "Janji itu bisa membuatnya tidak percaya.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "“Sedikit tidak nyaman. Bersedia, ya?”",
              "feedback": "Jujur, tetapi prosedurnya belum dijelaskan.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menjelaskan caranya, rasa tidak nyaman yang singkat, dan bahwa ia boleh meminta berhenti, lalu meminta persetujuan.",
              "feedback": "Tepat. Ny. Lina merasa punya kendali.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menyiapkan",
          "narration": "Alat masih di lemari.",
          "choices": [
            {
              "id": "a",
              "text": "Menyiapkan alat, label, dan larutan fiksasi, menyalakan lampu, lalu meminta Ny. Lina berkemih.",
              "feedback": "Tepat. Semua siap sebelum sampel diambil.",
              "scores": {
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyiapkan larutan fiksasi setelah sampel diambil.",
              "feedback": "Sampel bisa mengering.",
              "scores": {
                "urutan": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menyiapkan alat dan lampu.",
              "feedback": "Baik, tetapi pasien belum diminta berkemih.",
              "scores": {
                "urutan": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Memasang spekulum",
          "narration": "Ny. Lina menegang.",
          "patient": "“Tunggu, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Mempercepat supaya segera selesai.",
              "feedback": "Permintaan pasien diabaikan dan terasa lebih nyeri.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Berhenti, mengajaknya bernapas pelan, lalu memasukkan spekulum tertutup setelah ia siap.",
              "feedback": "Tepat. Serviks terlihat licin dan tidak berdarah.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Berhenti sebentar tanpa bicara.",
              "feedback": "Permintaannya dihormati, tetapi ia perlu ditenangkan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Mengambil sampel",
          "narration": "Anda memegang spatula.",
          "choices": [
            {
              "id": "b",
              "text": "Mengusap satu sisi dan membiarkan kaca kering.",
              "feedback": "Sampel kurang dan selnya rusak.",
              "scores": {
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Memutar 360°, mengoles tipis, dan segera memasukkan kaca ke larutan fiksasi.",
              "feedback": "Tepat. Sampel cukup dan tidak mengering.",
              "scores": {
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "Memutar 360° dan mengoles tebal.",
              "feedback": "Pengambilannya benar, tetapi sel yang menumpuk sulit dibaca.",
              "scores": {
                "teknik": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menyampaikan hasil",
          "narration": "Ny. Lina sudah berpakaian.",
          "patient": "“Saya kanker tidak?”",
          "choices": [
            {
              "id": "b",
              "text": "“Pasti bukan kanker.”",
              "feedback": "Hasil selnya belum keluar.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tunggu hasilnya seminggu lagi.”",
              "feedback": "Benar, tetapi temuan hari ini belum dijelaskan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Mulut rahim Ibu tampak baik. Hasil selnya keluar sekitar satu minggu. Kalau normal, tetap periksa rutin, ya.”",
              "feedback": "Tepat. Jujur dan jelas tindak lanjutnya.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            }
          ]
        }
      ]
    },
    {
      "id": "berdarah-setelah-berhubungan",
      "title": "Berdarah setelah berhubungan",
      "intro": "Ny. Sri, 46 tahun, punya tiga anak, mengeluh berdarah setelah berhubungan sejak dua bulan lalu.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menanggapi keluhan",
          "narration": "Ny. Sri menunduk.",
          "patient": "“Saya malu cerita, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "“Tidak usah malu, saya sudah biasa.”",
              "feedback": "Perasaannya diabaikan.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "“Terima kasih sudah mau datang. Ceritanya aman di sini. Pelan-pelan saja.”",
              "feedback": "Tepat. Ny. Sri mulai bercerita.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "“Sejak kapan berdarahnya?”",
              "feedback": "Relevan, tetapi rasa malunya belum ditanggapi.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Menggali risiko",
          "narration": "Keputihannya juga berbau.",
          "patient": "“Saya belum pernah periksa.”",
          "choices": [
            {
              "id": "b",
              "text": "Menganggapnya infeksi biasa.",
              "feedback": "Perdarahan setelah berhubungan adalah tanda bahaya.",
              "scores": {
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan apakah nyeri.",
              "feedback": "Penting, tetapi belum cukup.",
              "scores": {
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan perdarahan di luar haid, nyeri, berat badan, merokok, dan riwayat keluarga.",
              "feedback": "Tepat. Beratnya turun dan ia merokok.",
              "scores": {
                "urutan": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Melihat serviks",
          "narration": "Ada massa yang mudah berdarah saat tersentuh.",
          "choices": [
            {
              "id": "a",
              "text": "Menyentuh seperlunya, mencatat letak dan ukuran, lalu menekan ringan dengan kassa bila berdarah.",
              "feedback": "Tepat. Pasien aman dan temuannya tercatat.",
              "scores": {
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengusap massa berkali-kali.",
              "feedback": "Perdarahannya bisa bertambah.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Melepas spekulum tanpa mencatat.",
              "feedback": "Perdarahan berkurang, tetapi temuannya tidak terdokumentasi.",
              "scores": {
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Mengambil keputusan",
          "narration": "Perdarahan berhenti.",
          "choices": [
            {
              "id": "b",
              "text": "Menyuruh kontrol tahun depan.",
              "feedback": "Terlambat dan berbahaya.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menunggu hasil pap smear, lalu menentukan rujukan.",
              "feedback": "Hasilnya bisa normal walaupun ada kanker.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Merujuk untuk pemeriksaan lanjutan tanpa menunggu pap smear.",
              "feedback": "Tepat. Massa yang terlihat perlu dipastikan dengan biopsi.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menyampaikan temuan",
          "narration": "Ny. Sri sudah duduk.",
          "patient": "“Ada yang aneh, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Ibu kena kanker.”",
              "feedback": "Diagnosisnya belum dipastikan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "“Ada benjolan di mulut rahim yang mudah berdarah. Saya belum bisa memastikan penyebabnya, jadi Ibu perlu segera diperiksa dokter kandungan.”",
              "feedback": "Tepat. Jujur tanpa mendahului diagnosis.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "“Ibu perlu dirujuk.”",
              "feedback": "Benar, tetapi alasannya belum dijelaskan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menutup",
          "narration": "Ny. Sri menangis.",
          "patient": "“Saya takut.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi waktu, menanyakan siapa yang bisa menemani, lalu menjelaskan rujukannya.",
              "feedback": "Tepat. Ia mendapat dukungan dan langkah yang jelas.",
              "scores": {
                "komunikasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Jangan menangis.”",
              "feedback": "Perasaannya tidak diterima.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Memberi surat rujukan dan tisu.",
              "feedback": "Membantu, tetapi ia perlu didampingi.",
              "scores": {
                "komunikasi": 1
              },
              "next": null
            }
          ]
        }
      ]
    }
  ],
  "rubrics": [
    {
      "id": "osce-fase-1-pap-smear",
      "title": "OSCE FASE 1 Sistem Reproduksi - PAP Smear",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, memperkenalkan diri, menanyakan identitas pasien (nama, usia, paritas)",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan keluhan utama/maksud kedatangan pasien (keputihan) dan mengeksplorasi riwayat penyakit sekarang (onset penyakit, karakteristik keluhan utama, gejala penyerta, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS SEDERHANA"
        },
        {
          "id": "i3",
          "name": "Menanyakan Riwayat penyakit dahulu dan riwayat penyakit keluarga (Riwayat penyakit serupa pada keluarga)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS SEDERHANA"
        },
        {
          "id": "i4",
          "name": "Eksplorasi faktor risiko (riwayat diet/gaya hidup, merokok dan faktor yang memperberat dan memperingan, riwayat menstruasi, riwayat kontrasepsi",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS SEDERHANA"
        },
        {
          "id": "i5",
          "name": "Melakukan verbal informed consent (minta persetujuan kepada pasien akan dilakujan pemberiksaan)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS SEDERHANA"
        },
        {
          "id": "i6",
          "name": "Mempersiapkan instrumen, larutan fiksasi, dan formulir rujukan pemeriksaan sitologi dan menyalakan lampu pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Mempersilakan pasien berkemih dan berbaring pada posisi litotomi",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Mencuci tangan 6 langkah kemudian melakukan inspeksi dan palpasi abdomen",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Mencuci tangan dan memakai sarung tangan kemudian melakukan pemeriksaan inspeksi, palpasi genitalia eksterna dan inspekulo",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Memasukkan dengan benar spatula ke dalam kanalis servikalis, memutarnya 360o untuk mengusap semua permukaan serviks/Memasukan dengan benar cytobrush ke dalam kanalis servikalis memutarnya 180o untuk mengusap semua permukaan serviks",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Mengoles spatula/ cytobrush di atas kaca objek yang disediakan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Memasukkan kaca objek ke dalam larutan fiksasi Alkohol 90%",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Melepas speculum",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Memasukkan sarung tangan ke dalam chlorine 0,5%, kemudian mencuci tangan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i15",
          "name": "Mematikan lampu pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i16",
          "name": "Mencuci tangan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i17",
          "name": "Lakukan poin berikut",
          "competency": "EDUKASI",
          "points": [
            "Menjelaskan hasil pemeriksaan ginekologi yang dilakukan",
            "Menjelaskan bahwa hasil pap smear membutuhkan waktu kurang lebih 1 minggu",
            "Menjelaskan bahwa apabila hasilnya normal pasien harus deteksi dini secara rutin"
          ]
        },
        {
          "id": "i18",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 10 (Pap Smear) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      }
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Pap Smear (2024)",
      "url": "https://drive.google.com/file/d/1jNI7yq4m8ZrBtpQ0l4HxelZBGKqpbtXb/view"
    },
    {
      "title": "Checklist OSCE Fase I – Pap Smear (2021)",
      "url": "https://drive.google.com/file/d/1a4Fw-zcMBUL4Jew-Ah3H2JwR7UnNK91i/view"
    }
  ]
};

export default content;
