import { ProblemSlideData } from '../types';

export const PROBLEM_SLIDES: ProblemSlideData[] = [
  {
    id: 'v-1',
    folio: 'V.1',
    chapter: 'bab5',
    chapterLabel: 'Bab V: Ruang Vektor',
    subchapterTitle: 'Sifat Ruang Vektor',
    tabShortTitle: 'V.1 Sifat Ruang Vektor',
    sourceRef: 'Sumber Soal: docs/soal/ruangVektor (Slide 49, No. 3) & Solusi Referensi (Slide 53-54)',
    problemStatement:
      'Misalkan $W = \\left\\{ \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\middle| a, b, c, d \\in \\mathbb{R}, \\ b + 2c - d = 0 \\right\\}$. Periksa apakah $W$ suatu subruang dari $M_{2\\times 2}$.',
    materialBasis:
      'Berdasarkan ALIN-5 (hlm. 9-11), himpunan $W$ merupakan subruang dari $M_{2\\times 2}$ apabila memenuhi empat syarat: $W \\neq \\{ \\}$, $W \\subseteq M_{2\\times 2}$, tertutup terhadap penjumlahan, serta tertutup terhadap perkalian dengan skalar.',
    steps: [
      {
        stepNumber: 1,
        title: 'Syarat 1 & 2: Tak-Kosong dan Himpunan Bagian',
        description:
          'Pilih matriks nol $O = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} \\in M_{2\\times 2}$. Karena $0 + 2(0) - 0 = 0$, maka $O \\in W$ sehingga $W \\neq \\{ \\}$. Setiap anggota $W$ berordo $2 \\times 2$ dengan entri bilangan riil, sehingga $W \\subseteq M_{2\\times 2}$.',
        span: 'half',
      },
      {
        stepNumber: 2,
        title: 'Syarat 3: Tertutup terhadap Penjumlahan',
        description:
          'Ambil $\\bar{u} = \\begin{pmatrix} a_1 & b_1 \\\\ c_1 & d_1 \\end{pmatrix}$ dan $\\bar{v} = \\begin{pmatrix} a_2 & b_2 \\\\ c_2 & d_2 \\end{pmatrix}$ di $W$, sehingga $b_1 + 2c_1 - d_1 = 0$ dan $b_2 + 2c_2 - d_2 = 0$.',
        mathBlocks: [
          '(b_1 + b_2) + 2(c_1 + c_2) - (d_1 + d_2) = (b_1 + 2c_1 - d_1) + (b_2 + 2c_2 - d_2) = 0 + 0 = 0',
        ],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: 'Syarat 4: Tertutup terhadap Perkalian Skalar',
        description:
          'Ambil $\\bar{u} = \\begin{pmatrix} a_1 & b_1 \\\\ c_1 & d_1 \\end{pmatrix} \\in W$ dan $k \\in \\mathbb{R}$, maka $k\\bar{u} = \\begin{pmatrix} ka_1 & kb_1 \\\\ kc_1 & kd_1 \\end{pmatrix}$. Karena memenuhi persamaan syarat:',
        mathBlocks: ['kb_1 + 2kc_1 - kd_1 = k(b_1 + 2c_1 - d_1) = k(0) = 0 \\implies k\\bar{u} \\in W'],
        span: 'half',
      },
      {
        stepNumber: 4,
        title: 'Kesimpulan',
        description:
          'Karena seluruh empat syarat subruang terpenuhi ($\\bar{u} + \\bar{v} \\in W$ dan $k\\bar{u} \\in W$), maka $W$ terbukti merupakan subruang dari $M_{2\\times 2}$.',
        span: 'half',
        isConclusion: true,
      },
    ],
    finalSummary: 'W terbukti merupakan subruang dari M_{2x2} (4 syarat terpenuhi).',
    statusTag: 'Solusi Valid',
  },
  {
    id: 'v-2',
    folio: 'V.2',
    chapter: 'bab5',
    chapterLabel: 'Bab V: Ruang Vektor',
    subchapterTitle: 'Kombinasi Linier',
    tabShortTitle: 'V.2 Kombinasi Linier',
    sourceRef: 'Sumber Soal: docs/soal/ruangVektor (Slide 50, No. 1) & Solusi Referensi (Slide 58)',
    problemStatement:
      'Apakah $(0, 4, 5)$ merupakan kombinasi linear dari $\\bar{u} = (0, -2, 2)$ dan $\\bar{v} = (1, 3, -1)$?',
    materialBasis:
      'Berdasarkan ALIN-5 (hlm. 14-20), vektor $\\bar{w}$ merupakan kombinasi linear dari $\\bar{u}$ dan $\\bar{v}$ jika terdapat skalar $k_1, k_2 \\in \\mathbb{R}$ sehingga SPL $k_1\\bar{u} + k_2\\bar{v} = \\bar{w}$ konsisten.',
    steps: [
      {
        stepNumber: 1,
        title: 'Bentuk Persamaan Kombinasi Linear',
        description:
          'Tuliskan $k_1(0, -2, 2) + k_2(1, 3, -1) = (0, 4, 5)$ sebagai sistem persamaan linear (SPL):',
        mathBlocks: [
          '\\begin{cases} 0k_1 + k_2 = 0 \\\\ -2k_1 + 3k_2 = 4 \\\\ 2k_1 - k_2 = 5 \\end{cases}',
        ],
        span: 'half',
      },
      {
        stepNumber: 2,
        title: 'Reduksi Matriks Diperbesar melalui OBE',
        description:
          'Susun vektor sebagai kolom matriks koefisien dan lakukan OBE ($B_1 \\leftrightarrow B_3$, lalu $B_3 + B_1$):',
        mathBlocks: [
          '\\left(\\begin{array}{cc|c} 0 & 1 & 0 \\\\ -2 & 3 & 4 \\\\ 2 & -1 & 5 \\end{array}\\right) \\sim \\left(\\begin{array}{cc|c} 2 & -1 & 5 \\\\ 0 & 1 & 0 \\\\ 0 & 2 & 9 \\end{array}\\right) \\sim \\left(\\begin{array}{cc|c} 2 & -1 & 5 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 9 \\end{array}\\right)',
        ],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: 'Uji Konsistensi Baris & Substitusi',
        description:
          'Baris terakhir menyatakan $0k_1 + 0k_2 = 9$ (kontradiksi). Secara substitusi, $k_2 = 0$ memberi $-2k_1 = 4 \\implies k_1 = -2$ pada persamaan kedua, tetapi $2k_1 = 5 \\implies k_1 = \\frac{5}{2}$ pada persamaan ketiga.',
        span: 'half',
      },
      {
        stepNumber: 4,
        title: 'Kesimpulan',
        description:
          'Karena nilai $k_1 = -2 \\neq \\frac{5}{2}$ dan baris terakhir OBE tidak konsisten, SPL tidak memiliki solusi. Jadi, $(0, 4, 5)$ bukan kombinasi linear dari $\\bar{u}$ dan $\\bar{v}$.',
        span: 'half',
        isConclusion: true,
      },
    ],
    correctionNote:
      'Catatan Koreksi: Slide solusi referensi (Slide 58) menuliskan persamaan kedua sebagai -3w + 3x = 4. Berdasarkan komponen kedua vektor u = (0, -2, 2), koefisien w yang benar adalah -2 sehingga persamaannya -2w + 3x = 4 (saat x = 0 diperoleh w = -2, berbeda dengan w = 5/2; kesimpulan akhir tetap tidak konsisten).',
    finalSummary: 'Bukan kombinasi linear (SPL tidak konsisten; baris OBE [0 0 | 9]).',
    statusTag: 'Solusi + Catatan Koreksi',
  },
  {
    id: 'v-3',
    folio: 'V.3',
    chapter: 'bab5',
    chapterLabel: 'Bab V: Ruang Vektor',
    subchapterTitle: 'Membangun dan Bebas Linier',
    tabShortTitle: 'V.3 Membangun & Bebas Linier',
    sourceRef: 'Sumber Soal: docs/soal/ruangVektor (Slide 51, No. 1) | Turunan langsung dari ALIN-5',
    problemStatement:
      'Tentukan apakah himpunan polinom $S = \\{p_1, p_2, p_3, p_4\\}$ merupakan span (membangun) bagi ruang polinom $P_2$, dengan $p_1 = 1 - x + 2x^2$, $p_2 = 3 + x$, $p_3 = 5 - x + 4x^2$, dan $p_4 = -2 - 2x + 2x^2$.',
    materialBasis:
      'Berdasarkan ALIN-5 (hlm. 22-24), himpunan $S$ membangun $P_2$ jika untuk sembarang polinom $p(x) = a + bx + cx^2 \\in P_2$, SPL dari $k_1p_1 + k_2p_2 + k_3p_3 + k_4p_4 = p(x)$ konsisten untuk setiap $a, b, c \\in \\mathbb{R}$.',
    steps: [
      {
        stepNumber: 1,
        title: 'Penyamaan Koefisien Polinom Sembarang',
        description:
          'Ambil sembarang $p(x) = a + bx + cx^2 \\in P_2$. Penyamaan koefisien suku $1$, $x$, dan $x^2$ pada $k_1p_1 + k_2p_2 + k_3p_3 + k_4p_4 = p(x)$ menghasilkan SPL:',
        mathBlocks: [
          '\\begin{cases} k_1 + 3k_2 + 5k_3 - 2k_4 = a \\\\ -k_1 + k_2 - k_3 - 2k_4 = b \\\\ 2k_1 + 0k_2 + 4k_3 + 2k_4 = c \\end{cases}',
        ],
        span: 'half',
      },
      {
        stepNumber: 2,
        title: 'OBE Tahap Pertama pada Matriks Diperbesar',
        description:
          'Bentuk matriks diperbesar lalu eliminasi kolom pertama dengan $B_2 + B_1$ dan $B_3 - 2B_1$:',
        mathBlocks: [
          '\\left(\\begin{array}{cccc|c} 1 & 3 & 5 & -2 & a \\\\ -1 & 1 & -1 & -2 & b \\\\ 2 & 0 & 4 & 2 & c \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 3 & 5 & -2 & a \\\\ 0 & 4 & 4 & -4 & a + b \\\\ 0 & -6 & -6 & 6 & c - 2a \\end{array}\\right)',
        ],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: 'OBE Tahap Akhir & Syarat Konsistensi',
        description:
          'Terapkan $\\frac{1}{4}B_2$ dilanjutkan $B_3 + 6B_2$ untuk memperoleh bentuk eselon baris:',
        mathBlocks: [
          '\\sim \\left(\\begin{array}{cccc|c} 1 & 3 & 5 & -2 & a \\\\ 0 & 1 & 1 & -1 & \\frac{a+b}{4} \\\\ 0 & 0 & 0 & 0 & \\frac{-a + 3b + 2c}{2} \\end{array}\\right)',
        ],
        span: 'half',
      },
      {
        stepNumber: 4,
        title: 'Kesimpulan',
        description:
          'Baris ketiga memaksa syarat $-a + 3b + 2c = 0$. Untuk polinom seperti $p(x) = x^2$ ($a = 0, b = 0, c = 1$), ruas kanan bernilai $1 \\neq 0$ sehingga SPL tidak konsisten. Jadi, $S$ tidak membangun $P_2$.',
        span: 'half',
        isConclusion: true,
      },
    ],
    finalSummary: 'Tidak membangun P_2 (SPL menuntut syarat -a + 3b + 2c = 0).',
    statusTag: 'Turunan ALIN-5',
  },
  {
    id: 'v-4',
    folio: 'V.4',
    chapter: 'bab5',
    chapterLabel: 'Bab V: Ruang Vektor',
    subchapterTitle: 'Basis dan Dimensi',
    tabShortTitle: 'V.4 Basis & Dimensi',
    sourceRef: 'Sumber Soal: docs/soal/ruangVektor (Slide 52, No. 1) | Turunan langsung dari ALIN-5',
    problemStatement:
      'Selidiki apakah himpunan vektor $S = \\{(0, 3, -3, -6), \\ (-2, 0, 0, 6), \\ (0, -4, -2, -2), \\ (0, -8, 4, -4)\\}$ adalah basis untuk $\\mathbb{R}^4$.',
    materialBasis:
      'Berdasarkan ALIN-5 (hlm. 30-33), himpunan $S$ merupakan basis bagi $\\mathbb{R}^4$ jika $S$ membangun $\\mathbb{R}^4$ dan bebas linear. Untuk 4 vektor di $\\mathbb{R}^4$, kedua sifat terpenuhi serentak apabila determinan matriks koefisien $\\det(\\text{MK}) \\neq 0$.',
    steps: [
      {
        stepNumber: 1,
        title: 'Pembentukan Matriks Koefisien MK',
        description:
          'Susun keempat vektor di $S$ sebagai kolom-kolom matriks koefisien $\\text{MK}$ berukuran $4 \\times 4$:',
        mathBlocks: [
          '\\text{MK} = \\begin{pmatrix} 0 & -2 & 0 & 0 \\\\ 3 & 0 & -4 & -8 \\\\ -3 & 0 & -2 & 4 \\\\ -6 & 6 & -2 & -4 \\end{pmatrix}',
        ],
        span: 'half',
      },
      {
        stepNumber: 2,
        title: 'Ekspansi Kofaktor pada Baris Pertama',
        description:
          'Baris pertama hanya memiliki satu entri tak-nol pada posisi $(1, 2)$, yaitu $a_{12} = -2$, sehingga ekspansi kofaktor memberi:',
        mathBlocks: [
          '\\det(\\text{MK}) = (-1)^{1+2}(-2)\\det\\begin{pmatrix} 3 & -4 & -8 \\\\ -3 & -2 & 4 \\\\ -6 & -2 & -4 \\end{pmatrix} = 2\\det(M_{12})',
        ],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: 'Evaluasi Determinan Submatriks 3x3',
        description: 'Hitung determinan minor $M_{12}$ dengan ekspansi baris pertama:',
        mathBlocks: [
          '\\det(M_{12}) = 3(8 + 8) - (-4)(12 + 24) + (-8)(6 - 12) = 48 + 144 + 48 = 240',
          '\\det(\\text{MK}) = 2(240) = 480 \\neq 0',
        ],
        span: 'half',
      },
      {
        stepNumber: 4,
        title: 'Kesimpulan Basis dan Dimensi',
        description:
          'Karena $\\det(\\text{MK}) = 480 \\neq 0$, SPL $\\text{MK}\\bar{k} = \\bar{b}$ konsisten untuk setiap $\\bar{b} \\in \\mathbb{R}^4$ ($S$ membangun) dan $\\text{MK}\\bar{k} = \\bar{0}$ hanya memiliki solusi trivial ($S$ bebas linear). Jadi, $S$ adalah basis bagi $\\mathbb{R}^4$ dengan $\\dim(\\mathbb{R}^4) = 4$.',
        span: 'half',
        isConclusion: true,
      },
    ],
    finalSummary: 'S merupakan basis R^4 karena det(MK) = 480 != 0 (dimensi = 4).',
    statusTag: 'Turunan ALIN-5',
  },
  {
    id: 'v-5',
    folio: 'V.5',
    chapter: 'bab5',
    chapterLabel: 'Bab V: Ruang Vektor',
    subchapterTitle: 'Ruang Baris, Kolom, dan Nol',
    tabShortTitle: 'V.5 Ruang Baris & Nol',
    sourceRef: 'Sumber Soal: docs/soal/ruangVektor (Slide 53, No. 1) | Turunan langsung dari ALIN-5',
    problemStatement:
      'Diketahui matriks $A = \\begin{pmatrix} 1 & 2 & -1 & 2 \\\\ -3 & 5 & 0 & 4 \\\\ 1 & 1 & 2 & 0 \\end{pmatrix}$.',
    problemParts: [
      { label: 'a.', content: 'Tentukan suatu basis untuk ruang baris $A$.' },
      { label: 'b.', content: 'Tentukan suatu basis untuk ruang nol $A$.' },
      {
        label: 'c.',
        content: 'Tunjukkan setiap vektor di ruang baris $A$ ortogonal dengan setiap vektor di ruang nol $A$.',
      },
    ],
    materialBasis:
      'Berdasarkan ALIN-5 (hlm. 34-43), basis ruang baris ditentukan dari satu utama pada OBE $A^t$ (atau baris tak-nol hasil OBE $A$), dan basis ruang nol diperoleh dari solusi parametrik SPL homogen $A\\bar{x} = \\bar{0}$.',
    steps: [
      {
        stepNumber: 1,
        title: 'Reduksi OBE Matriks A hingga Bentuk Eselon Tereduksi',
        description:
          'Lakukan OBE pada $A$ ($B_2 + 3B_1$, $B_3 - B_1$, tukar baris lalu normalisasi satu utama dan eliminasi ke atas):',
        mathBlocks: [
          '\\begin{pmatrix} 1 & 2 & -1 & 2 \\\\ -3 & 5 & 0 & 4 \\\\ 1 & 1 & 2 & 0 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & -1 & 2 \\\\ 0 & 1 & -3 & 2 \\\\ 0 & 11 & -3 & 10 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & -1 & 2 \\\\ 0 & 1 & -3 & 2 \\\\ 0 & 0 & 1 & -\\frac{2}{5} \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & \\frac{4}{5} \\\\ 0 & 0 & 1 & -\\frac{2}{5} \\end{pmatrix}',
        ],
        span: 'full',
      },
      {
        stepNumber: 2,
        title: '(a) Basis Ruang Baris A',
        description:
          'Matriks eselon tereduksi memiliki 3 satu utama (dan OBE pada $A^t$ memberi satu utama pada ketiga kolomnya), sehingga ketiga baris awal $A$ bebas linear dan membentuk basis ruang baris:',
        mathBlocks: ['B_{\\text{baris}} = \\{(1, 2, -1, 2), \\ (-3, 5, 0, 4), \\ (1, 1, 2, 0)\\}'],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: '(b) Basis Ruang Nol A',
        description:
          'Dari $A\\bar{x} = \\bar{0}$ diperoleh $x_1 = 0$, $x_2 = -\\frac{4}{5}x_4$, dan $x_3 = \\frac{2}{5}x_4$. Dengan parameter bebas $x_4 = t \\in \\mathbb{R}$:',
        mathBlocks: [
          '\\bar{x} = t\\begin{pmatrix} 0 \\\\ -\\frac{4}{5} \\\\ \\frac{2}{5} \\\\ 1 \\end{pmatrix} \\implies B_{\\text{nol}} = \\left\\{ \\begin{pmatrix} 0 \\\\ -4/5 \\\\ 2/5 \\\\ 1 \\end{pmatrix} \\right\\}',
        ],
        span: 'half',
      },
      {
        stepNumber: 4,
        title: '(c) Pembuktian Keortogonalan Ruang Baris dan Ruang Nol',
        description:
          'Uji hasil kali titik $\\bar{n}_1 = (0, -\\frac{4}{5}, \\frac{2}{5}, 1)^T$ dengan tiap vektor basis ruang baris $\\bar{r}_1, \\bar{r}_2, \\bar{r}_3$:',
        mathBlocks: [
          '\\bar{r}_1 \\bullet \\bar{n}_1 = 0 - \\frac{8}{5} - \\frac{2}{5} + 2 = 0, \\quad \\bar{r}_2 \\bullet \\bar{n}_1 = 0 - 4 + 0 + 4 = 0, \\quad \\bar{r}_3 \\bullet \\bar{n}_1 = 0 - \\frac{4}{5} + \\frac{4}{5} + 0 = 0',
        ],
        span: 'full',
        isConclusion: true,
      },
    ],
    finalSummary: 'Basis baris berdimensi 3, basis nol {(0, -4/5, 2/5, 1)^T}, terbukti ortogonal.',
    statusTag: 'Turunan ALIN-5',
  },
  {
    id: 'v-6',
    folio: 'V.6',
    chapter: 'bab5',
    chapterLabel: 'Bab V: Ruang Vektor',
    subchapterTitle: 'Rank dan Nulitas',
    tabShortTitle: 'V.6 Rank & Nulitas',
    sourceRef: 'Sumber Soal: docs/soal/ruangVektor (Slide 54, No. 1) | Turunan langsung dari ALIN-5',
    problemStatement:
      'Diketahui matriks $A = \\begin{pmatrix} 1 & 4 & 5 & 2 \\\\ 2 & 1 & 3 & 0 \\\\ -1 & 3 & 2 & 2 \\end{pmatrix}$.',
    problemParts: [
      { label: 'a.', content: 'Carilah suatu basis untuk ruang baris dari $A$.' },
      { label: 'b.', content: 'Carilah suatu basis untuk ruang kolom dari $A$.' },
      { label: 'c.', content: 'Carilah suatu basis untuk ruang nol dari $A$.' },
      { label: 'd.', content: 'Berapa $\\text{rank}(A)$ dan $\\text{nulitas}(A)$?' },
    ],
    materialBasis:
      'Berdasarkan ALIN-5 (hlm. 35-45), satu utama pada hasil OBE $A\'$ menentukan baris tak-nol untuk basis ruang baris dan kolom matriks asal $A$ untuk basis ruang kolom. $\\text{Rank}(A)$ adalah dimensi ruang baris/kolom, sedangkan $\\text{nulitas}(A)$ adalah dimensi ruang nol.',
    steps: [
      {
        stepNumber: 1,
        title: 'Reduksi OBE Matriks A ke Bentuk Eselon Tereduksi A\'',
        description:
          'Lakukan OBE ($B_2 - 2B_1$, $B_3 + B_1$, kemudian $-\\frac{1}{7}B_2$, $B_3 - 7B_2$, dan $B_1 - 4B_2$):',
        mathBlocks: [
          '\\begin{pmatrix} 1 & 4 & 5 & 2 \\\\ 2 & 1 & 3 & 0 \\\\ -1 & 3 & 2 & 2 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 4 & 5 & 2 \\\\ 0 & -7 & -7 & -4 \\\\ 0 & 7 & 7 & 4 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 4 & 5 & 2 \\\\ 0 & 1 & 1 & \\frac{4}{7} \\\\ 0 & 0 & 0 & 0 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 0 & 1 & -\\frac{2}{7} \\\\ 0 & 1 & 1 & \\frac{4}{7} \\\\ 0 & 0 & 0 & 0 \\end{pmatrix} = A\'',
        ],
        span: 'full',
      },
      {
        stepNumber: 2,
        title: '(a) Basis Ruang Baris & (b) Basis Ruang Kolom',
        description:
          'Satu utama pada $A\'$ terletak di kolom ke-1 dan ke-2. Baris tak-nol $A\'$ memberi basis ruang baris, dan kolom ke-1 serta ke-2 dari matriks awal $A$ memberi basis ruang kolom:',
        mathBlocks: [
          'B_{\\text{baris}} = \\left\\{\\left(1, 0, 1, -\\frac{2}{7}\\right), \\ \\left(0, 1, 1, \\frac{4}{7}\\right)\\right\\}, \\quad B_{\\text{kolom}} = \\left\\{\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\ \\begin{pmatrix} 4 \\\\ 1 \\\\ 3 \\end{pmatrix}\\right\\}',
        ],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: '(c) Basis Ruang Nol A',
        description:
          'Dari $A\'\\bar{x} = \\bar{0}$ diperoleh $x_1 = -x_3 + \\frac{2}{7}x_4$ dan $x_2 = -x_3 - \\frac{4}{7}x_4$. Dengan parameter bebas $x_3 = s, \\ x_4 = t \\in \\mathbb{R}$:',
        mathBlocks: [
          'B_{\\text{nol}} = \\left\\{ \\begin{pmatrix} -1 \\\\ -1 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\ \\begin{pmatrix} 2/7 \\\\ -4/7 \\\\ 0 \\\\ 1 \\end{pmatrix} \\right\\}',
        ],
        span: 'half',
      },
      {
        stepNumber: 4,
        title: '(d) Nilai Rank(A) dan Nulitas(A)',
        description:
          'Basis ruang baris maupun basis ruang kolom memuat tepat 2 vektor, sehingga rank(A) = 2. Basis ruang nol memuat tepat 2 vektor parameter bebas, sehingga nulitas(A) = 2 (memenuhi Teorema Rank-Nulitas: 2 + 2 = 4 kolom).',
        span: 'full',
        isConclusion: true,
      },
    ],
    finalSummary: 'rank(A) = 2 dan nulitas(A) = 2 (jumlah kolom = 4).',
    statusTag: 'Turunan ALIN-5',
  },
  {
    id: 'vi-1',
    folio: 'VI.1',
    chapter: 'bab6',
    chapterLabel: 'Bab VI: Ruang Hasil Kali Dalam',
    subchapterTitle: 'Hasil Kali Dalam',
    tabShortTitle: 'VI.1 Hasil Kali Dalam',
    sourceRef: 'Sumber Soal: docs/soal/ruangHasilKaliDalam (Slide 43, No. 4) & Solusi Referensi (Slide 47)',
    problemStatement:
      'Misalkan $\\bar{u}, \\bar{v},$ dan $\\bar{w}$ adalah vektor sehingga berlaku $\\langle \\bar{u}, \\bar{v} \\rangle = 2$, $\\langle \\bar{v}, \\bar{w} \\rangle = 5$, $\\langle \\bar{u}, \\bar{w} \\rangle = 5$, $\\|\\bar{u}\\| = 1$, $\\|\\bar{v}\\| = 2$, dan $\\|\\bar{w}\\| = 7$.',
    problemParts: [
      { label: 'a.', content: 'Hitunglah $\\langle \\bar{u} - \\bar{v} - 2\\bar{w}, \\ 4\\bar{u} + \\bar{v} \\rangle$.' },
      { label: 'b.', content: 'Hitunglah $\\|\\bar{u} - 2\\bar{v} + 4\\bar{w}\\|$.' },
    ],
    materialBasis:
      'Berdasarkan ALIN-6 (hlm. 4-5), gunakan aksioma simetris, aditivitas, dan homogenitas pada hasil kali dalam serta hubungan norm $\\|\\bar{x}\\| = \\langle \\bar{x}, \\bar{x} \\rangle^{1/2} \\iff \\langle \\bar{x}, \\bar{x} \\rangle = \\|\\bar{x}\\|^2$.',
    steps: [
      {
        stepNumber: 1,
        title: 'Konversi Norm Menjadi Hasil Kali Dalam Diri',
        description: 'Dari definisi $\\langle \\bar{x}, \\bar{x} \\rangle = \\|\\bar{x}\\|^2$, diperoleh:',
        mathBlocks: [
          '\\langle \\bar{u}, \\bar{u} \\rangle = 1^2 = 1, \\quad \\langle \\bar{v}, \\bar{v} \\rangle = 2^2 = 4, \\quad \\langle \\bar{w}, \\bar{w} \\rangle = 7^2 = 49',
        ],
        span: 'half',
      },
      {
        stepNumber: 2,
        title: 'Bagian (a): Penjabaran Aksioma Hasil Kali Dalam',
        description: 'Terapkan aditivitas, homogenitas, dan sifat simetris $\\langle \\bar{v}, \\bar{u} \\rangle = \\langle \\bar{u}, \\bar{v} \\rangle$:',
        mathBlocks: [
          '\\begin{aligned} \\langle \\bar{u} - \\bar{v} - 2\\bar{w}, 4\\bar{u} + \\bar{v} \\rangle &= 4\\langle \\bar{u}, \\bar{u} \\rangle - 3\\langle \\bar{u}, \\bar{v} \\rangle - \\langle \\bar{v}, \\bar{v} \\rangle - 8\\langle \\bar{u}, \\bar{w} \\rangle - 2\\langle \\bar{v}, \\bar{w} \\rangle \\\\ &= 4(1) - 3(2) - 4 - 8(5) - 2(5) = -56 \\end{aligned}',
        ],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: 'Bagian (b): Perhitungan Kuadrat Norm Terlebih Dahulu',
        description: 'Hitung $\\|\\bar{u} - 2\\bar{v} + 4\\bar{w}\\|^2 = \\langle \\bar{u} - 2\\bar{v} + 4\\bar{w}, \\ \\bar{u} - 2\\bar{v} + 4\\bar{w} \\rangle$:',
        mathBlocks: [
          '\\begin{aligned} \\|\\bar{u} - 2\\bar{v} + 4\\bar{w}\\|^2 &= \\|\\bar{u}\\|^2 + 4\\|\\bar{v}\\|^2 + 16\\|\\bar{w}\\|^2 - 4\\langle \\bar{u}, \\bar{v} \\rangle + 8\\langle \\bar{u}, \\bar{w} \\rangle - 16\\langle \\bar{v}, \\bar{w} \\rangle \\\\ &= 1 + 4(4) + 16(49) - 4(2) + 8(5) - 16(5) = 753 \\end{aligned}',
        ],
        span: 'half',
      },
      {
        stepNumber: 4,
        title: 'Penarikan Akar & Kesimpulan',
        description:
          'Karena $\\|\\bar{x}\\| = \\langle \\bar{x}, \\bar{x} \\rangle^{1/2} \\ge 0$, diperoleh $\\|\\bar{u} - 2\\bar{v} + 4\\bar{w}\\| = \\sqrt{753}$. Jadi, jawaban (a) adalah $-56$ dan (b) adalah $\\sqrt{753}$.',
        span: 'half',
        isConclusion: true,
      },
    ],
    correctionNote:
      'Catatan Koreksi: Slide solusi referensi (Slide 47, bagian 4b) mendistribusikan pangkat 1/2 secara linear ke setiap suku hingga memperoleh 29 + 4 sqrt(5) - 4 sqrt(10). Operasi akar tidak bersifat linear; kuadrat norm wajib dihitung dulu via <x, x> = 753 baru diakarkan menjadi sqrt(753).',
    finalSummary: '(a) -56 dan (b) sqrt(753).',
    statusTag: 'Solusi + Catatan Koreksi',
  },
  {
    id: 'vi-2',
    folio: 'VI.2',
    chapter: 'bab6',
    chapterLabel: 'Bab VI: Ruang Hasil Kali Dalam',
    subchapterTitle: 'Sudut, Keortogonalan pada Ruang Hasil Kali Dalam dan Basis Ortonormal',
    tabShortTitle: 'VI.2 Keortogonalan & Ortonormal',
    sourceRef: 'Sumber Soal: docs/soal/ruangHasilKaliDalam (Slide 44, No. 1) & Solusi Referensi (Slide 50)',
    problemStatement:
      'Misalkan $\\mathbb{R}^4$ memiliki hasil kali dalam Euclides. Carilah dua buah vektor yang ortogonal terhadap vektor $\\bar{u} = (2, 1, -4, 0)$, $\\bar{v} = (-1, -1, 2, 2)$, dan $\\bar{w} = (3, 2, 5, 4)$.',
    materialBasis:
      'Berdasarkan ALIN-6 (hlm. 5, 10-11), vektor $\\bar{a} \\in \\mathbb{R}^4$ ortogonal terhadap $\\bar{u}, \\bar{v}, \\bar{w}$ jika $\\langle \\bar{a}, \\bar{u} \\rangle = \\langle \\bar{a}, \\bar{v} \\rangle = \\langle \\bar{a}, \\bar{w} \\rangle = 0$. Syarat vektor satuan $\\langle \\bar{a}, \\bar{a} \\rangle = 1$ memilih sepasang vektor satuan berlawanan arah.',
    steps: [
      {
        stepNumber: 1,
        title: 'Persamaan Syarat Keortogonalan',
        description:
          'Misalkan $\\bar{a} = (a_1, a_2, a_3, a_4)$. Syarat $\\langle \\bar{a}, \\bar{u} \\rangle = \\langle \\bar{a}, \\bar{v} \\rangle = \\langle \\bar{a}, \\bar{w} \\rangle = 0$ memberi SPL homogen:',
        mathBlocks: [
          '\\begin{cases} 2a_1 + a_2 - 4a_3 = 0 \\\\ -a_1 - a_2 + 2a_3 + 2a_4 = 0 \\\\ 3a_1 + 2a_2 + 5a_3 + 4a_4 = 0 \\end{cases}',
        ],
        span: 'half',
      },
      {
        stepNumber: 2,
        title: 'Solusi Parametrik melalui OBE',
        description:
          'Reduksi matriks koefisien melalui OBE menghasilkan bentuk eselon tereduksi $\\begin{pmatrix} 1 & 0 & 0 & 34/11 \\\\ 0 & 1 & 0 & -4 \\\\ 0 & 0 & 1 & 6/11 \\end{pmatrix}$. Dengan mengambil $a_4 = 11t$ ($t \\in \\mathbb{R}, t \\neq 0$):',
        mathBlocks: ['\\bar{a} = t(-34, 44, -6, 11)'],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: 'Normalisasi Menjadi Vektor Satuan',
        description: 'Terapkan syarat panjang satuan $\\langle \\bar{a}, \\bar{a} \\rangle = 1$:',
        mathBlocks: [
          '((-34)^2 + 44^2 + (-6)^2 + 11^2)t^2 = (1156 + 1936 + 36 + 121)t^2 = 3249t^2 = 1',
          't = \\pm \\frac{1}{\\sqrt{3249}} = \\pm \\frac{1}{57}',
        ],
        span: 'half',
      },
      {
        stepNumber: 4,
        title: 'Kesimpulan Dua Vektor Ortogonal',
        description:
          'Dua buah vektor satuan di $\\mathbb{R}^4$ yang ortogonal terhadap $\\bar{u}, \\bar{v},$ dan $\\bar{w}$ adalah:',
        mathBlocks: ['\\bar{a}_1 = \\frac{1}{57}(-34, 44, -6, 11), \\qquad \\bar{a}_2 = -\\frac{1}{57}(-34, 44, -6, 11)'],
        span: 'half',
        isConclusion: true,
      },
    ],
    finalSummary: 'Dua vektor ortogonal satuan: +/- (1/57)(-34, 44, -6, 11).',
    statusTag: 'Solusi Valid',
  },
  {
    id: 'vi-3',
    folio: 'VI.3',
    chapter: 'bab6',
    chapterLabel: 'Bab VI: Ruang Hasil Kali Dalam',
    subchapterTitle: 'Proses Gram-Schmidt',
    tabShortTitle: 'VI.3 Proses Gram-Schmidt',
    sourceRef: 'Sumber Soal: docs/soal/ruangHasilKaliDalam (Slide 45, No. 3) & Solusi Referensi (Slide 56-57)',
    problemStatement:
      'Diketahui $\\mathbb{R}^3$ dilengkapi dengan hasil kali dalam $\\langle \\bar{u}, \\bar{v} \\rangle = u_1v_1 + 2u_2v_2 + 3u_3v_3$. Gunakan proses Gram-Schmidt untuk memperoleh suatu basis ortonormal dari basis $B = \\{(1, 0, 0), \\ (2, 2, 0), \\ (3, 3, 3)\\}$.',
    materialBasis:
      'Berdasarkan ALIN-6 (hlm. 16-25), proses Gram-Schmidt menormalisasi vektor pada setiap langkah dan memproyeksikan vektor berikutnya memakai hasil kali dalam berbobot $\\langle \\bar{u}, \\bar{v} \\rangle = u_1v_1 + 2u_2v_2 + 3u_3v_3$.',
    steps: [
      {
        stepNumber: 1,
        title: 'Langkah 1: Vektor Ortonormal Pertama',
        description:
          'Untuk $\\bar{u}_1 = (1, 0, 0)$, hitung norm berbobot $\\|\\bar{u}_1\\| = \\sqrt{1(1)^2 + 2(0)^2 + 3(0)^2} = 1$, maka:',
        mathBlocks: ['\\bar{v}_1 = \\frac{\\bar{u}_1}{\\|\\bar{u}_1\\|} = (1, 0, 0)'],
        span: 'half',
      },
      {
        stepNumber: 2,
        title: 'Langkah 2: Proyeksi & Vektor Ortonormal Kedua',
        description:
          'Hitung $\\langle \\bar{u}_2, \\bar{v}_1 \\rangle = 1(2)(1) + 0 + 0 = 2$. Kurangkan proyeksi pada $\\bar{v}_1$ lalu normalisasi dengan norm berbobot:',
        mathBlocks: [
          '\\bar{q}_1 = (2, 2, 0) - 2(1, 0, 0) = (0, 2, 0), \\quad \\|\\bar{q}_1\\| = \\sqrt{0 + 2(2)^2 + 0} = 2\\sqrt{2}',
          '\\bar{v}_2 = \\frac{\\bar{q}_1}{\\|\\bar{q}_1\\|} = \\left(0, \\frac{1}{\\sqrt{2}}, 0\\right)',
        ],
        span: 'half',
      },
      {
        stepNumber: 3,
        title: 'Langkah 3: Proyeksi & Vektor Ortonormal Ketiga',
        description:
          'Hitung $\\langle \\bar{u}_3, \\bar{v}_1 \\rangle = 3$ dan $\\langle \\bar{u}_3, \\bar{v}_2 \\rangle = 2(3)\\left(\\frac{1}{\\sqrt{2}}\\right) = 3\\sqrt{2}$. Maka:',
        mathBlocks: [
          '\\bar{q}_2 = (3, 3, 3) - 3(1, 0, 0) - 3\\sqrt{2}\\left(0, \\frac{1}{\\sqrt{2}}, 0\\right) = (0, 0, 3)',
          '\\|\\bar{q}_2\\| = \\sqrt{3(3)^2} = 3\\sqrt{3} \\implies \\bar{v}_3 = \\left(0, 0, \\frac{1}{\\sqrt{3}}\\right)',
        ],
        span: 'half',
      },
      {
        stepNumber: 4,
        title: 'Kesimpulan Basis Ortonormal',
        description:
          'Ketiga vektor saling ortogonal dan bernorm 1 terhadap $\\langle \\bar{u}, \\bar{v} \\rangle = u_1v_1 + 2u_2v_2 + 3u_3v_3$. Basis ortonormal yang diperoleh:',
        mathBlocks: [
          '\\left\\{ (1, 0, 0), \\ \\left(0, \\frac{1}{\\sqrt{2}}, 0\\right), \\ \\left(0, 0, \\frac{1}{\\sqrt{3}}\\right) \\right\\}',
        ],
        span: 'half',
        isConclusion: true,
      },
    ],
    correctionNote:
      'Catatan Koreksi: Slide solusi referensi (Slide 56-57) keliru memakai norm Euclides biasa (||(0,2,0)||^2 = 4 dan normalisasi Euclides) sehingga menghasilkan y_3 = (0, -3, 3) yang tidak ortogonal terhadap y_2 (<y_3, y_2> = -12 != 0). Seluruh norm wajib memakai hasil kali dalam berbobot u1^2 + 2u2^2 + 3u3^2.',
    finalSummary: '{(1, 0, 0), (0, 1/sqrt(2), 0), (0, 0, 1/sqrt(3))}.',
    statusTag: 'Solusi + Catatan Koreksi',
  },
];
