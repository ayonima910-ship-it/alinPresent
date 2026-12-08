import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function det(matrix) {
  const n = matrix.length;
  if (n === 1) return matrix[0][0];
  if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
  let total = 0;
  for (let col = 0; col < n; col++) {
    const sub = matrix.slice(1).map((row) => row.filter((_, j) => j !== col));
    total += (col % 2 === 0 ? 1 : -1) * matrix[0][col] * det(sub);
  }
  return total;
}

function dot(a, b) {
  return a.reduce((acc, val, i) => acc + val * b[i], 0);
}

// 1. V.1 (Sifat Ruang Vektor No. 3): b + 2c - d = 0
{
  const inW = ({ b, c, d }) => b + 2 * c - d === 0;
  const zero = { a: 0, b: 0, c: 0, d: 0 };
  const u = { a: 5, b: 2, c: 1, d: 4 };
  const v = { a: -3, b: -6, c: 4, d: 2 };
  assert.equal(inW(zero), true);
  assert.equal(inW(u), true);
  assert.equal(inW(v), true);
  assert.equal(inW({ a: u.a + v.a, b: u.b + v.b, c: u.c + v.c, d: u.d + v.d }), true);
  assert.equal(inW({ a: 3 * u.a, b: 3 * u.b, c: 3 * u.c, d: 3 * u.d }), true);
}

// 2. V.2 (Kombinasi Linier No. 1): (0,4,5) dari u=(0,-2,2), v=(1,3,-1)
{
  const aug = [
    [0, 1, 0],
    [-2, 3, 4],
    [2, -1, 5],
  ];
  assert.notEqual(det(aug), 0, 'Matriks diperbesar V.2 harus berdeterminan tak-nol (inkonsisten)');
  // k2 = 0 -> baris 2 memberi k1 = -2, baris 3 memberi k1 = 5/2
  assert.equal(-2 * -2 + 3 * 0, 4);
  assert.equal(2 * 2.5 - 0, 5);
}

// 3. V.3 (Membangun dan Bebas Linier No. 1): P_2 span check
{
  const cols = [
    [1, -1, 2],
    [3, 1, 0],
    [5, -1, 4],
    [-2, -2, 2],
  ];
  // Setiap kolom memenuhi -a + 3b + 2c = 0 sehingga tidak mungkin membangun P_2
  for (const [a, b, c] of cols) {
    assert.equal(-a + 3 * b + 2 * c, 0);
  }
  // Kontra-contoh p(x) = x^2 -> (a,b,c) = (0,0,1)
  assert.notEqual(-0 + 3 * 0 + 2 * 1, 0);
}

// 4. V.4 (Basis dan Dimensi No. 1): det(MK) = 480
{
  const mk = [
    [0, -2, 0, 0],
    [3, 0, -4, -8],
    [-3, 0, -2, 4],
    [-6, 6, -2, -4],
  ];
  assert.equal(det(mk), 480);
}

// 5. V.5 (Ruang Baris, Kolom, dan Nol No. 1)
{
  const A = [
    [1, 2, -1, 2],
    [-3, 5, 0, 4],
    [1, 1, 2, 0],
  ];
  const n1 = [0, -4 / 5, 2 / 5, 1];
  for (const row of A) {
    assert.ok(Math.abs(dot(row, n1)) < 1e-12, 'Setiap baris A harus ortogonal terhadap n1');
  }
  // Submatriks 3x3 kolom 1..3 memiliki determinan tak-nol -> rank = 3
  const A3 = A.map((r) => r.slice(0, 3));
  assert.notEqual(det(A3), 0);
}

// 6. V.6 (Rank dan Nulitas No. 1)
{
  const A = [
    [1, 4, 5, 2],
    [2, 1, 3, 0],
    [-1, 3, 2, 2],
  ];
  const nullBasis1 = [-1, -1, 1, 0];
  const nullBasis2 = [2 / 7, -4 / 7, 0, 1];
  for (const row of A) {
    assert.ok(Math.abs(dot(row, nullBasis1)) < 1e-12);
    assert.ok(Math.abs(dot(row, nullBasis2)) < 1e-12);
  }
  // Minor 2x2 pertama = 1*1 - 4*2 = -7 != 0, minor 3x3 = 0 -> rank = 2, nulitas = 2
  assert.equal(det([[1, 4], [2, 1]]), -7);
  assert.equal(det(A.map((r) => [r[0], r[1], r[2]])), 0);
  assert.equal(det(A.map((r) => [r[0], r[1], r[3]])), 0);
}

// 7. VI.1 (Hasil Kali Dalam No. 4)
{
  const uv = 2;
  const vw = 5;
  const uw = 5;
  const uu = 1 ** 2;
  const vv = 2 ** 2;
  const ww = 7 ** 2;
  const ansA = 4 * uu - 3 * uv - vv - 8 * uw - 2 * vw;
  const normSqB = uu + 4 * vv + 16 * ww - 4 * uv + 8 * uw - 16 * vw;
  assert.equal(ansA, -56);
  assert.equal(normSqB, 753);
}

// 8. VI.2 (Sudut, Keortogonalan dan Basis Ortonormal No. 1)
{
  const u = [2, 1, -4, 0];
  const v = [-1, -1, 2, 2];
  const w = [3, 2, 5, 4];
  const cand = [-34, 44, -6, 11];
  assert.equal(dot(cand, u), 0);
  assert.equal(dot(cand, v), 0);
  assert.equal(dot(cand, w), 0);
  assert.equal(dot(cand, cand), 3249);
  assert.equal(57 ** 2, 3249);
}

// 9. VI.3 (Proses Gram-Schmidt No. 3): <u, v> = u1v1 + 2u2v2 + 3u3v3
{
  const wDot = (a, b) => a[0] * b[0] + 2 * a[1] * b[1] + 3 * a[2] * b[2];
  const v1 = [1, 0, 0];
  const v2 = [0, 1 / Math.sqrt(2), 0];
  const v3 = [0, 0, 1 / Math.sqrt(3)];
  const basis = [v1, v2, v3];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const expected = i === j ? 1 : 0;
      assert.ok(Math.abs(wDot(basis[i], basis[j]) - expected) < 1e-12);
    }
  }
}

// 10. Cek aturan higienitas & cakupan (R-02 & AGENTS.md)
function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

const filesToCheck = [
  path.join(root, 'index.html'),
  path.join(root, 'DESIGN.md'),
  ...walkFiles(path.join(root, 'src')),
];

for (const filePath of filesToCheck) {
  const content = fs.readFileSync(filePath, 'utf8');
  assert.equal(content.includes('\u2014'), false, `Ditemukan karakter em-dash terlarang di ${filePath}`);
  assert.equal(content.includes(' -- '), false, `Ditemukan tanda ' -- ' terlarang di ${filePath}`);
}

const slidesSource = fs.readFileSync(path.join(root, 'src', 'data', 'slides.ts'), 'utf8');
const bab5Matches = slidesSource.match(/chapter:\s*'bab5'/g) ?? [];
const bab6Matches = slidesSource.match(/chapter:\s*'bab6'/g) ?? [];
assert.equal(bab5Matches.length, 6, 'Harus ada tepat 6 subbab Bab V');
assert.equal(bab6Matches.length, 3, 'Harus ada tepat 3 subbab Bab VI');
assert.equal(slidesSource.includes('Perubahan Basis'), false, 'Perubahan Basis harus dikecualikan');
assert.equal(slidesSource.includes('Latihan Bab'), false, 'Latihan akhir PDF harus dikecualikan');

console.log('PASS: Seluruh 9 verifikasi matematis dan cek higienitas (R-02, cakupan AGENTS.md) berhasil.');
