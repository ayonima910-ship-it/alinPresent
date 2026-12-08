import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { chromium } from 'playwright-core';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 4179;
const URL = `http://127.0.0.1:${PORT}`;

function startPreviewServer() {
  const viteBin = path.join(process.cwd(), 'node_modules', 'vite', 'bin', 'vite.js');
  const child = spawn(process.execPath, [viteBin, 'preview', '--port', String(PORT), '--host', '127.0.0.1', '--strictPort'], {
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        reject(new Error('Timeout memulai server vite preview.'));
      }
    }, 15000);

    const onData = (chunk) => {
      const text = chunk.toString();
      if (!settled && text.includes(String(PORT))) {
        settled = true;
        clearTimeout(timer);
        resolve(child);
      }
    };
    child.stdout.on('data', onData);
    child.stderr.on('data', (c) => {
      const text = c.toString();
      if (!settled && text.toLowerCase().includes('error')) {
        settled = true;
        clearTimeout(timer);
        reject(new Error(text));
      }
    });
    child.on('exit', (code) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(new Error(`Server berhenti dengan kode ${code}`));
      }
    });
  });
}

async function run() {
  const server = await startPreviewServer();
  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });

  const consoleErrors = [];
  const pageErrors = [];
  const logLines = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto(URL, { waitUntil: 'networkidle' });

    // 1. Sampul & 4 Slot Anggota Kelompok
    const h1CountCover = await page.locator('h1').count();
    assert.equal(h1CountCover, 1, 'Sampul harus memiliki tepat 1 h1');
    await page.getByRole('button', { name: 'Isi Data Kelompok' }).click();
    await page.getByLabel('Nama Anggota 1').fill('Uji Mahasiswa Satu');
    await page.getByLabel('NIM Anggota 1').fill('241511001');
    await page.getByRole('button', { name: 'Simpan Data' }).click();
    await page.getByText('Uji Mahasiswa Satu').waitFor();
    await page.getByRole('button', { name: 'Isi Data Kelompok' }).click();
    await page.getByRole('button', { name: 'Reset Placeholder' }).click();
    await page.getByText('[Isi Nama Anggota 1]').waitFor();
    logLines.push('Cover & 4-slot team form: PASS (save + reset placeholder)');

    // 2. Tab Filter Bab V / Bab VI / Semua
    await page.getByRole('button', { name: 'Bab V: Ruang Vektor (6)' }).click();
    assert.equal(await page.locator('.sub-tab').count(), 6);
    await page.getByRole('button', { name: 'Bab VI: Ruang Hasil Kali Dalam (3)' }).click();
    assert.equal(await page.locator('.sub-tab').count(), 3);
    await page.getByRole('button', { name: 'Semua Slide (11)' }).click();
    assert.equal(await page.locator('.sub-tab').count(), 11);
    logLines.push('Chapter filter tabs: PASS (Bab V=6, Bab VI=3, Semua=11)');

    // 3. Uji Tema Gelap & Terang + Dialog Pintasan
    await page.getByRole('button', { name: 'Aktifkan tema gelap' }).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await page.getByRole('button', { name: 'Aktifkan tema terang' }).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    logLines.push('Theme toggle (light/dark): PASS');

    await page.getByRole('button', { name: 'Buka daftar pintasan keyboard' }).click();
    await page.locator('dialog[open]').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog[open]').count(), 0);
    logLines.push('Shortcuts dialog (open + Esc close): PASS');

    // 4. Klik semua 11 slide + cek step-by-step reveal + cek zero overflow pada 1366x768 dan 1920x1080
    for (const vp of [
      { width: 1366, height: 768 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(vp);
      const subTabs = page.locator('.sub-tab');
      const count = await subTabs.count();

      for (let i = 0; i < count; i++) {
        await subTabs.nth(i).click();
        const label = (await subTabs.nth(i).textContent())?.trim() ?? `Slide ${i + 1}`;
        assert.equal(await page.locator('h1').count(), 1, `${label} harus memiliki tepat 1 h1`);

        const isProblem = (await page.locator('.derivation-stage').count()) > 0;
        if (isProblem) {
          // Pastikan mulai dari 0 lalu uji Empty State & buka bertahap 1..4
          await page.keyboard.press('0');
          await page.getByText('Belum Ada Langkah yang Dibuka').waitFor();
          for (let s = 1; s <= 4; s++) {
            await page.locator('.deck-footer .nav-btn--primary').click();
            assert.equal(await page.locator('.step-card').count(), s);
          }
          // Pastikan 0 error KaTeX
          assert.equal(await page.locator('.katex-error').count(), 0, `${label} memiliki error KaTeX`);
          assert.equal(await page.locator('.math-error-fallback').count(), 0, `${label} jatuh ke fallback`);
        }

        const metrics = await page.evaluate(() => {
          const doc = document.documentElement;
          const stage = document.querySelector('.stage-canvas');
          const rail = document.querySelector('.problem-rail');
          const deriv = document.querySelector('.derivation-body');
          return {
            docScrollH: doc.scrollHeight,
            winH: window.innerHeight,
            docScrollW: doc.scrollWidth,
            winW: window.innerWidth,
            stageScrollH: stage ? stage.scrollHeight : 0,
            stageClientH: stage ? stage.clientHeight : 0,
            railScrollH: rail ? rail.scrollHeight : 0,
            railClientH: rail ? rail.clientHeight : 0,
            derivScrollH: deriv ? deriv.scrollHeight : 0,
            derivClientH: deriv ? deriv.clientHeight : 0,
          };
        });

        assert.ok(
          metrics.docScrollH <= metrics.winH + 1,
          `${label} (${vp.width}x${vp.height}) page vertical overflow: ${metrics.docScrollH} > ${metrics.winH}`,
        );
        assert.ok(
          metrics.docScrollW <= metrics.winW + 1,
          `${label} (${vp.width}x${vp.height}) page horizontal overflow: ${metrics.docScrollW} > ${metrics.winW}`,
        );
        assert.ok(
          metrics.stageScrollH <= metrics.stageClientH + 2,
          `${label} (${vp.width}x${vp.height}) stage overflow: ${metrics.stageScrollH} > ${metrics.stageClientH}`,
        );
        if (isProblem) {
          assert.ok(
            metrics.railScrollH <= metrics.railClientH + 2,
            `${label} (${vp.width}x${vp.height}) left rail overflow: ${metrics.railScrollH} > ${metrics.railClientH}`,
          );
          assert.ok(
            metrics.derivScrollH <= metrics.derivClientH + 2,
            `${label} (${vp.width}x${vp.height}) derivation overflow: ${metrics.derivScrollH} > ${metrics.derivClientH}`,
          );
        }
      }
      logLines.push(`All 11 slides + 4-step reveal + zero overflow @ ${vp.width}x${vp.height}: PASS`);
    }

    // 5. Uji tombol Buka Slide di SummarySlide
    await page.locator('.sub-tab').last().click();
    await page.locator('.row-jump-btn').first().click();
    await page.getByRole('heading', { level: 1, name: 'Sifat Ruang Vektor' }).waitFor();
    logLines.push('Summary jump button -> Sifat Ruang Vektor: PASS');

    // 6. Uji Keyboard Navigation (R, 0, ArrowRight, ArrowLeft)
    await page.keyboard.press('0');
    assert.equal(await page.locator('.step-card').count(), 0);
    await page.keyboard.press('r');
    assert.equal(await page.locator('.step-card').count(), 4);
    await page.keyboard.press('ArrowLeft');
    assert.equal(await page.locator('.step-card').count(), 3);
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('.step-card').count(), 4);
    logLines.push('Keyboard navigation (0, R, ArrowLeft, ArrowRight): PASS');

    // 7. Uji Mobile Breakpoint 375x812 (R-03)
    await page.setViewportSize({ width: 375, height: 812 });
    await page.locator('.sub-tab', { hasText: 'V.5' }).click();
    await page.keyboard.press('r');
    const mobileMetrics = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('.filter-tab, .util-btn, .nav-btn')).filter(
        (b) => b.offsetParent !== null,
      );
      const minBtnHeight = Math.min(...buttons.map((b) => b.getBoundingClientRect().height));
      return {
        scrollW: document.documentElement.scrollWidth,
        winW: window.innerWidth,
        minBtnHeight,
        count: buttons.length,
      };
    });
    assert.ok(
      mobileMetrics.scrollW <= mobileMetrics.winW + 1,
      `Mobile horizontal overflow: ${mobileMetrics.scrollW} > ${mobileMetrics.winW}`,
    );
    assert.ok(
      mobileMetrics.minBtnHeight >= 44,
      `Mobile button tap target < 44px: ${mobileMetrics.minBtnHeight}`,
    );
    logLines.push(`Mobile 375x812 (no horizontal overflow, min button ${Math.round(mobileMetrics.minBtnHeight)}px): PASS`);

    assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join('; ')}`);
    assert.equal(pageErrors.length, 0, `Page errors: ${pageErrors.join('; ')}`);
    logLines.push('Console & page errors: 0');

    console.log(logLines.join('\n'));
  } finally {
    await browser.close();
    server.kill();
  }
}

run().catch((err) => {
  console.error('UI VERIFICATION FAILED:', err);
  process.exit(1);
});
