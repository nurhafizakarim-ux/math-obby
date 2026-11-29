import { Difficulty, Question } from '../types/game';

export const DIFFICULTY_META: Record<
  Difficulty,
  {
    label: string;
    subtitle: string;
    badgeClass: string;
  }
> = {
  easy: {
    label: 'MUDAH',
    subtitle: 'Aras Asas',
    badgeClass: 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
  },
  medium: {
    label: 'SEDERHANA',
    subtitle: 'Aras Aplikasi',
    badgeClass: 'bg-amber-500/20 border-amber-400/60 text-amber-300'
  },
  hard: {
    label: 'TINGGI',
    subtitle: 'Aras Penyelesaian Masalah',
    badgeClass: 'bg-rose-500/20 border-rose-400/60 text-rose-300'
  }
};

export const QUESTION_BANK: Question[] = [
  // =========================================================================
  // TAHAP 1 – MUDAH (EASY) — 12 Soalan
  // =========================================================================

  // SP 4.4.1 – Nisbah tiga kuantiti (Soalan 1 - 3)
  {
    id: 1,
    difficulty: 'easy',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Diberi nisbah epal kepada oren ialah 2 : 3 dan nisbah oren kepada mangga ialah 3 : 4. Apakah nisbah epal : oren : mangga?',
    options: ['2 : 3 : 4', '2 : 4 : 3', '3 : 2 : 4'],
    correctAnswer: '2 : 3 : 4',
    correctIndex: 0, // A
    explanation: 'Nilai sepunya oren sudah sama iaitu 3. Maka nisbah epal : oren : mangga ialah 2 : 3 : 4.'
  },
  {
    id: 2,
    difficulty: 'easy',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Nisbah buku merah kepada buku biru ialah 4 : 5. Nisbah buku biru kepada buku hijau ialah 5 : 2. Tentukan nisbah ketiga-tiga warna buku tersebut.',
    options: ['4 : 2 : 5', '4 : 5 : 2', '5 : 4 : 2'],
    correctAnswer: '4 : 5 : 2',
    correctIndex: 1, // B
    explanation: 'Nilai sepunya buku biru sudah sama iaitu 5. Maka nisbah buku merah : buku biru : buku hijau ialah 4 : 5 : 2.'
  },
  {
    id: 3,
    difficulty: 'easy',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Nisbah ayam kepada itik ialah 3 : 2. Nisbah ayam kepada angsa ialah 3 : 4. Apakah nisbah ayam : itik : angsa?',
    options: ['3 : 4 : 2', '2 : 3 : 4', '3 : 2 : 4'],
    correctAnswer: '3 : 2 : 4',
    correctIndex: 2, // C
    explanation: 'Nilai sepunya ayam sudah sama iaitu 3. Maka nisbah ayam : itik : angsa ialah 3 : 2 : 4.'
  },

  // SP 4.4.2 – Nisbah dan nilai berkaitan (Soalan 4 - 6)
  {
    id: 4,
    difficulty: 'easy',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah bilangan pen merah kepada pen biru ialah 2 : 3. Jika terdapat 8 batang pen merah, berapakah bilangan pen biru?',
    options: ['12', '10', '14'],
    correctAnswer: '12',
    correctIndex: 0, // A
    explanation: 'Pen merah = 2 bahagian = 8 batang. 1 bahagian = 8 ÷ 2 = 4 batang. Bilangan pen biru = 3 × 4 = 12 batang.'
  },
  {
    id: 5,
    difficulty: 'easy',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah murid lelaki kepada murid perempuan ialah 3 : 5. Jika jumlah murid ialah 24 orang, berapakah bilangan murid perempuan?',
    options: ['9 orang', '15 orang', '18 orang'],
    correctAnswer: '15 orang',
    correctIndex: 1, // B
    explanation: 'Jumlah bahagian = 3 + 5 = 8 bahagian. 1 bahagian = 24 ÷ 8 = 3 orang. Bilangan murid perempuan = 5 × 3 = 15 orang.'
  },
  {
    id: 6,
    difficulty: 'easy',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah gula kepada tepung kepada mentega ialah 1 : 2 : 3. Jika gula yang digunakan ialah 4 cawan, berapakah jumlah cawan tepung dan mentega?',
    options: ['12 cawan', '16 cawan', '20 cawan'],
    correctAnswer: '20 cawan',
    correctIndex: 2, // C
    explanation: '1 bahagian (gula) = 4 cawan. Tepung = 2 × 4 = 8 cawan dan mentega = 3 × 4 = 12 cawan. Jumlah = 8 + 12 = 20 cawan.'
  },

  // SP 4.4.3 – Nilai berkaitan kadar (Soalan 7 - 9)
  {
    id: 7,
    difficulty: 'easy',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Sebuah kereta bergerak sejauh 120 km dalam masa 2 jam. Berapakah lajunya?',
    options: ['40 km/j', '60 km/j', '80 km/j'],
    correctAnswer: '60 km/j',
    correctIndex: 1, // B
    explanation: 'Laju = Jarak ÷ Masa = 120 ÷ 2 = 60 km/j.'
  },
  {
    id: 8,
    difficulty: 'easy',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Harga 5 batang pensel ialah RM10. Berapakah harga sebatang pensel?',
    options: ['RM2', 'RM3', 'RM5'],
    correctAnswer: 'RM2',
    correctIndex: 0, // A
    explanation: 'Harga sebatang pensel = RM10 ÷ 5 = RM2.'
  },
  {
    id: 9,
    difficulty: 'easy',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Sebuah mesin menghasilkan 30 botol dalam masa 3 minit. Berapakah botol yang dihasilkan dalam seminit?',
    options: ['5 botol', '10 botol', '15 botol'],
    correctAnswer: '10 botol',
    correctIndex: 1, // B
    explanation: 'Bilangan botol dalam seminit = 30 ÷ 3 = 10 botol.'
  },

  // SP 4.4.4 – Penyelesaian masalah nisbah, kadar dan kadaran (Soalan 10 - 12)
  {
    id: 10,
    difficulty: 'easy',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Nisbah tepung kepada gula dalam satu resipi ialah 2 : 1. Jika 6 cawan tepung digunakan, berapakah cawan gula diperlukan?',
    options: ['2 cawan', '3 cawan', '4 cawan'],
    correctAnswer: '3 cawan',
    correctIndex: 1, // B
    explanation: 'Tepung = 2 bahagian = 6 cawan. 1 bahagian (gula) = 6 ÷ 2 = 3 cawan.'
  },
  {
    id: 11,
    difficulty: 'easy',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Jarak 1 cm pada peta mewakili 5 km jarak sebenar. Berapakah jarak sebenar bagi 4 cm pada peta?',
    options: ['15 km', '20 km', '25 km'],
    correctAnswer: '20 km',
    correctIndex: 1, // B
    explanation: 'Jarak sebenar = 4 × 5 = 20 km.'
  },
  {
    id: 12,
    difficulty: 'easy',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Harga 3 batang pen ialah RM6. Berapakah harga 5 batang pen pada kadar yang sama?',
    options: ['RM8', 'RM10', 'RM12'],
    correctAnswer: 'RM10',
    correctIndex: 1, // B
    explanation: 'Harga 1 batang pen = RM6 ÷ 3 = RM2. Harga 5 batang pen = RM2 × 5 = RM10.'
  },

  // =========================================================================
  // TAHAP 2 – SEDERHANA (MEDIUM) — 12 Soalan
  // =========================================================================

  // SP 4.4.1 – Nisbah tiga kuantiti (Soalan 1 - 3)
  {
    id: 13,
    difficulty: 'medium',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Diberi nisbah A : B = 2 : 3 dan B : C = 6 : 5. Apakah nisbah A : B : C?',
    options: ['2 : 6 : 5', '4 : 6 : 5', '4 : 3 : 5'],
    correctAnswer: '4 : 6 : 5',
    correctIndex: 1, // B
    explanation: 'Samakan nilai sepunya B kepada 6: A : B = 2×2 : 3×2 = 4 : 6. Maka nisbah A : B : C = 4 : 6 : 5.'
  },
  {
    id: 14,
    difficulty: 'medium',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Nisbah P : Q = 3 : 4 dan Q : R = 2 : 5. Tentukan nisbah P : Q : R.',
    options: ['3 : 4 : 10', '3 : 2 : 5', '6 : 4 : 5'],
    correctAnswer: '3 : 4 : 10',
    correctIndex: 0, // A
    explanation: 'Samakan nilai sepunya Q kepada 4: Q : R = 2×2 : 5×2 = 4 : 10. Maka nisbah P : Q : R = 3 : 4 : 10.'
  },
  {
    id: 15,
    difficulty: 'medium',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Diberi nisbah X : Y = 5 : 2 dan X : Z = 10 : 3. Apakah nisbah X : Y : Z?',
    options: ['10 : 2 : 3', '5 : 4 : 3', '10 : 4 : 3'],
    correctAnswer: '10 : 4 : 3',
    correctIndex: 2, // C
    explanation: 'Samakan nilai sepunya X kepada 10: X : Y = 5×2 : 2×2 = 10 : 4. Maka nisbah X : Y : Z = 10 : 4 : 3.'
  },

  // SP 4.4.2 – Nisbah dan nilai berkaitan (Soalan 4 - 6)
  {
    id: 16,
    difficulty: 'medium',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah bilangan buku Amir kepada buku Bakar ialah 4 : 7. Jika Amir mempunyai 20 buah buku, berapakah buku Bakar?',
    options: ['28 buah', '35 buah', '40 buah'],
    correctAnswer: '35 buah',
    correctIndex: 1, // B
    explanation: 'Amir = 4 bahagian = 20 buah. 1 bahagian = 20 ÷ 4 = 5 buah. Buku Bakar = 7 × 5 = 35 buah.'
  },
  {
    id: 17,
    difficulty: 'medium',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah gula kepada tepung ialah 2 : 3. Jika jumlah kedua-duanya ialah 55 kg, berapakah berat tepung?',
    options: ['22 kg', '30 kg', '33 kg'],
    correctAnswer: '33 kg',
    correctIndex: 2, // C
    explanation: 'Jumlah bahagian = 2 + 3 = 5 bahagian. 1 bahagian = 55 ÷ 5 = 11 kg. Berat tepung = 3 × 11 = 33 kg.'
  },
  {
    id: 18,
    difficulty: 'medium',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah merah : biru : kuning ialah 2 : 3 : 5. Jika bilangan objek kuning ialah 25, berapakah jumlah semua objek?',
    options: ['40', '50', '60'],
    correctAnswer: '50',
    correctIndex: 1, // B
    explanation: 'Kuning = 5 bahagian = 25. 1 bahagian = 25 ÷ 5 = 5. Merah = 2 × 5 = 10 dan biru = 3 × 5 = 15. Jumlah semua objek = 10 + 15 + 25 = 50.'
  },

  // SP 4.4.3 – Nilai berkaitan kadar (Soalan 7 - 9)
  {
    id: 19,
    difficulty: 'medium',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Sebuah bas bergerak sejauh 180 km dengan kelajuan purata 60 km/j. Berapakah masa yang diambil?',
    options: ['2 jam', '3 jam', '4 jam'],
    correctAnswer: '3 jam',
    correctIndex: 1, // B
    explanation: 'Masa = Jarak ÷ Kelajuan = 180 ÷ 60 = 3 jam.'
  },
  {
    id: 20,
    difficulty: 'medium',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Harga 3 kg epal ialah RM45. Berapakah harga bagi 5 kg epal pada kadar yang sama?',
    options: ['RM60', 'RM70', 'RM75'],
    correctAnswer: 'RM75',
    correctIndex: 2, // C
    explanation: 'Harga 1 kg epal = RM45 ÷ 3 = RM15. Harga 5 kg epal = RM15 × 5 = RM75.'
  },
  {
    id: 21,
    difficulty: 'medium',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Sebuah mesin mengisi 240 ml air dalam masa 4 minit. Berapakah isipadu air yang diisi dalam 7 minit pada kadar yang sama?',
    options: ['360 ml', '420 ml', '480 ml'],
    correctAnswer: '420 ml',
    correctIndex: 1, // B
    explanation: 'Isipadu air seminit = 240 ÷ 4 = 60 ml. Isipadu air dalam 7 minit = 60 × 7 = 420 ml.'
  },

  // SP 4.4.4 – Penyelesaian masalah nisbah, kadar dan kadaran (Soalan 10 - 12)
  {
    id: 22,
    difficulty: 'medium',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Empat orang pekerja menghasilkan 20 kotak dalam sehari. Jika kadar kerja sama, berapakah kotak yang dapat dihasilkan oleh 6 orang pekerja?',
    options: ['25 kotak', '30 kotak', '35 kotak'],
    correctAnswer: '30 kotak',
    correctIndex: 1, // B
    explanation: '1 orang pekerja menghasilkan 20 ÷ 4 = 5 kotak sehari. 6 orang pekerja menghasilkan 5 × 6 = 30 kotak.'
  },
  {
    id: 23,
    difficulty: 'medium',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Nisbah murid lelaki kepada murid perempuan ialah 3 : 5. Jika terdapat 32 orang murid, berapakah beza bilangan murid perempuan dengan murid lelaki?',
    options: ['6 orang', '8 orang', '10 orang'],
    correctAnswer: '8 orang',
    correctIndex: 1, // B
    explanation: 'Jumlah bahagian = 3 + 5 = 8 bahagian. 1 bahagian = 32 ÷ 8 = 4 orang. Perempuan = 5 × 4 = 20 orang, lelaki = 3 × 4 = 12 orang. Beza = 20 − 12 = 8 orang.'
  },
  {
    id: 24,
    difficulty: 'medium',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Sebuah kereta bergerak sejauh 150 km dalam masa 2.5 jam. Berapakah jarak yang boleh ditempuh dalam masa 4 jam pada kelajuan yang sama?',
    options: ['210 km', '240 km', '270 km'],
    correctAnswer: '240 km',
    correctIndex: 1, // B
    explanation: 'Kelajuan = 150 ÷ 2.5 = 60 km/j. Jarak dalam 4 jam = 60 × 4 = 240 km.'
  },

  // =========================================================================
  // TAHAP 3 – TINGGI (HARD) — 12 Soalan
  // =========================================================================

  // SP 4.4.1 – Nisbah tiga kuantiti (Soalan 1 - 3)
  {
    id: 25,
    difficulty: 'hard',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Diberi nisbah A : B = 4 : 7 dan B : C = 14 : 9. Apakah nisbah A : B : C?',
    options: ['4 : 14 : 9', '8 : 14 : 9', '8 : 7 : 9'],
    correctAnswer: '8 : 14 : 9',
    correctIndex: 1, // B
    explanation: 'Samakan nilai sepunya B kepada 14: A : B = 4×2 : 7×2 = 8 : 14. Maka nisbah A : B : C = 8 : 14 : 9.'
  },
  {
    id: 26,
    difficulty: 'hard',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Nisbah P : Q = 6 : 5 dan Q : R = 15 : 8. Tentukan nisbah P : Q : R.',
    options: ['18 : 15 : 8', '6 : 15 : 8', '18 : 5 : 8'],
    correctAnswer: '18 : 15 : 8',
    correctIndex: 0, // A
    explanation: 'Samakan nilai sepunya Q kepada 15: P : Q = 6×3 : 5×3 = 18 : 15. Maka nisbah P : Q : R = 18 : 15 : 8.'
  },
  {
    id: 27,
    difficulty: 'hard',
    spCode: 'SP 4.4.1',
    topic: 'Nisbah Tiga Kuantiti',
    question: 'Diberi nisbah X : Y = 7 : 4 dan X : Z = 21 : 10. Apakah nisbah X : Y : Z?',
    options: ['21 : 4 : 10', '21 : 12 : 10', '7 : 12 : 10'],
    correctAnswer: '21 : 12 : 10',
    correctIndex: 1, // B
    explanation: 'Samakan nilai sepunya X kepada 21: X : Y = 7×3 : 4×3 = 21 : 12. Maka nisbah X : Y : Z = 21 : 12 : 10.'
  },

  // SP 4.4.2 – Nisbah dan nilai berkaitan (Soalan 4 - 6)
  {
    id: 28,
    difficulty: 'hard',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah bilangan bola merah kepada bola biru ialah 5 : 8. Jika bilangan bola merah ialah 35, berapakah bilangan bola biru?',
    options: ['48', '56', '64'],
    correctAnswer: '56',
    correctIndex: 1, // B
    explanation: 'Bola merah = 5 bahagian = 35 biji. 1 bahagian = 35 ÷ 5 = 7 biji. Bilangan bola biru = 8 × 7 = 56 biji.'
  },
  {
    id: 29,
    difficulty: 'hard',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah buku Matematik : Sains : Bahasa Melayu ialah 3 : 4 : 5. Jika jumlah buku ialah 96 buah, berapakah bilangan buku Bahasa Melayu?',
    options: ['32 buah', '36 buah', '40 buah'],
    correctAnswer: '40 buah',
    correctIndex: 2, // C
    explanation: 'Jumlah bahagian = 3 + 4 + 5 = 12 bahagian. 1 bahagian = 96 ÷ 12 = 8 buah. Buku Bahasa Melayu = 5 × 8 = 40 buah.'
  },
  {
    id: 30,
    difficulty: 'hard',
    spCode: 'SP 4.4.2',
    topic: 'Nisbah dan Nilai Berkaitan',
    question: 'Nisbah bilangan murid kelas A : B : C ialah 5 : 7 : 9. Jika kelas B mempunyai 42 orang murid, berapakah jumlah murid kelas A dan C?',
    options: ['72 orang', '84 orang', '96 orang'],
    correctAnswer: '84 orang',
    correctIndex: 1, // B
    explanation: 'Kelas B = 7 bahagian = 42 orang. 1 bahagian = 42 ÷ 7 = 6 orang. Kelas A = 5 × 6 = 30 orang dan kelas C = 9 × 6 = 54 orang. Jumlah = 30 + 54 = 84 orang.'
  },

  // SP 4.4.3 – Nilai berkaitan kadar (Soalan 7 - 9)
  {
    id: 31,
    difficulty: 'hard',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Sebuah kereta bergerak sejauh 315 km dengan kelajuan purata 70 km/j. Berapakah masa yang diperlukan untuk perjalanan tersebut?',
    options: ['4 jam', '4.5 jam', '5 jam'],
    correctAnswer: '4.5 jam',
    correctIndex: 1, // B
    explanation: 'Masa = Jarak ÷ Kelajuan = 315 ÷ 70 = 4.5 jam.'
  },
  {
    id: 32,
    difficulty: 'hard',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Harga 2.4 kg buah ialah RM18. Berapakah harga bagi 4 kg buah yang sama?',
    options: ['RM25', 'RM30', 'RM36'],
    correctAnswer: 'RM30',
    correctIndex: 1, // B
    explanation: 'Harga bagi 4 kg buah = RM18 ÷ 2.4 × 4 = RM30.'
  },
  {
    id: 33,
    difficulty: 'hard',
    spCode: 'SP 4.4.3',
    topic: 'Nilai Berkaitan Kadar',
    question: 'Sebuah paip mengalirkan 18 liter air dalam masa 6 minit. Berapakah masa yang diperlukan untuk mengalirkan 45 liter air pada kadar yang sama?',
    options: ['12 minit', '15 minit', '18 minit'],
    correctAnswer: '15 minit',
    correctIndex: 1, // B
    explanation: 'Kadar aliran air = 18 ÷ 6 = 3 liter/minit. Masa yang diperlukan = 45 ÷ 3 = 15 minit.'
  },

  // SP 4.4.4 – Penyelesaian masalah nisbah, kadar dan kadaran (Soalan 10 - 12)
  {
    id: 34,
    difficulty: 'hard',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Nisbah tepung kepada gula ialah 5 : 7. Jika jumlah tepung dan gula ialah 144 kg, berapakah beza berat gula dengan tepung?',
    options: ['12 kg', '24 kg', '36 kg'],
    correctAnswer: '24 kg',
    correctIndex: 1, // B
    explanation: 'Jumlah bahagian = 5 + 7 = 12 bahagian. 1 bahagian = 144 ÷ 12 = 12 kg. Gula = 7 × 12 = 84 kg, tepung = 5 × 12 = 60 kg. Beza = 84 − 60 = 24 kg.'
  },
  {
    id: 35,
    difficulty: 'hard',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Sebuah resipi untuk 8 orang memerlukan 600 g tepung. Anggarkan jumlah tepung yang diperlukan untuk menyediakan resipi bagi 14 orang.',
    options: ['900 g', '1 000 g', '1 050 g'],
    correctAnswer: '1 050 g',
    correctIndex: 2, // C
    explanation: 'Jumlah tepung yang diperlukan = 600 ÷ 8 × 14 = 1 050 g.'
  },
  {
    id: 36,
    difficulty: 'hard',
    spCode: 'SP 4.4.4',
    topic: 'Penyelesaian Masalah Nisbah, Kadar dan Kadaran',
    question: 'Sebuah kereta bergerak sejauh 198 km dalam masa 3 jam. Dengan menganggarkan jarak kepada 200 km, apakah anggaran kelajuan purata kereta tersebut?',
    options: ['60 km/j', '67 km/j', '75 km/j'],
    correctAnswer: '67 km/j',
    correctIndex: 1, // B
    explanation: 'Anggaran kelajuan purata = 200 ÷ 3 ≈ 67 km/j.'
  }
];

export const SP_DETAILS = {
  'SP 4.4.1': {
    title: 'Pusingan 1 — Math Security Gate',
    skill: 'Menentukan nisbah tiga kuantiti apabila dua atau lebih nisbah dua kuantiti diberi',
    zoneName: 'Fasiliti Sekuriti Futuristik',
    badgeColor: 'bg-emerald-500',
    accentColor: '#10B981',
    startQuestionIndex: 0 // Q 1..3 (indices 0..2)
  },
  'SP 4.4.2': {
    title: 'Pusingan 2 — Math Construction Bridge',
    skill: 'Menentukan nisbah atau nilai berkaitan berdasarkan nisbah kuantiti yang diberi',
    zoneName: 'Jambatan Pembinaan Skyscraper',
    badgeColor: 'bg-sky-500',
    accentColor: '#0EA5E9',
    startQuestionIndex: 3 // Q 4..6 (indices 3..5)
  },
  'SP 4.4.3': {
    title: 'Pusingan 3 — Math Factory',
    skill: 'Menentukan nilai yang berkaitan dengan suatu kadar',
    zoneName: 'Kilang Jentera & Konveyor',
    badgeColor: 'bg-amber-500',
    accentColor: '#F59E0B',
    startQuestionIndex: 6 // Q 7..9 (indices 6..8)
  },
  'SP 4.4.4': {
    title: 'Pusingan 4 — Math Survival Zone',
    skill: 'Menyelesaikan masalah yang melibatkan nisbah, kadar dan kadaran, termasuk membuat anggaran',
    zoneName: 'Zon Ikhtiar Hidup Lahar Berapi',
    badgeColor: 'bg-purple-500',
    accentColor: '#8B5CF6',
    startQuestionIndex: 9 // Q 10..12 (indices 9..11)
  }
};

// Shuffle kedudukan pilihan jawapan A, B dan C dan padankan mengikut kandungan jawapan betul
export function shuffleQuestionOptions(question: Question): Question {
  const shuffledOptions = [...question.options];

  // Fisher-Yates Shuffle
  for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledOptions[i], shuffledOptions[j]] =
      [shuffledOptions[j], shuffledOptions[i]];
  }

  const updatedCorrectIndex = shuffledOptions.findIndex(
    option => option === question.correctAnswer
  );

  return {
    ...question,
    options: shuffledOptions as [string, string, string],
    correctIndex: updatedCorrectIndex >= 0 ? updatedCorrectIndex : question.correctIndex
  };
}

// Generate 12 soalan bagi tahap kesukaran dipilih dengan pilihan jawapan yang diacak
export function generateSessionQuestions(difficulty: Difficulty): Question[] {
  return QUESTION_BANK
    .filter(question => question.difficulty === difficulty)
    .map(question => shuffleQuestionOptions(question));
}
