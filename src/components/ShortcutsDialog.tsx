import React, { useEffect, useRef } from 'react';

interface ShortcutsDialogProps {
  open: boolean;
  onClose: () => void;
}

export const ShortcutsDialog: React.FC<ShortcutsDialogProps> = ({ open, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleCancel = (e: React.SyntheticEvent<HTMLDialogElement>): void => {
    e.preventDefault();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="shortcuts-dialog"
      aria-labelledby="shortcuts-dialog-title"
      onCancel={handleCancel}
    >
      <div className="dialog-inner">
        <div className="dialog-header">
          <h2 id="shortcuts-dialog-title" className="section-heading" style={{ margin: 0 }}>
            Pintasan Keyboard Presentasi
          </h2>
          <button type="button" className="util-btn" onClick={onClose}>
            Tutup (Esc)
          </button>
        </div>

        <ul className="shortcuts-list">
          <li className="shortcut-row">
            <span>Buka langkah berikutnya / lanjut ke slide berikutnya</span>
            <span>
              <kbd className="kbd-key">Spasi</kbd> atau <kbd className="kbd-key">Panah Kanan</kbd>
            </span>
          </li>
          <li className="shortcut-row">
            <span>Tutup langkah terakhir / kembali ke slide sebelumnya</span>
            <kbd className="kbd-key">Panah Kiri</kbd>
          </li>
          <li className="shortcut-row">
            <span>Lompat langsung antar slide (tanpa step-by-step)</span>
            <kbd className="kbd-key">Shift + Panah Kiri / Kanan</kbd>
          </li>
          <li className="shortcut-row">
            <span>Tampilkan seluruh langkah pada slide aktif</span>
            <kbd className="kbd-key">R</kbd>
          </li>
          <li className="shortcut-row">
            <span>Ulangi penyajian langkah dari kondisi awal</span>
            <kbd className="kbd-key">0</kbd>
          </li>
          <li className="shortcut-row">
            <span>Masuk atau keluar mode layar penuh</span>
            <kbd className="kbd-key">F</kbd>
          </li>
          <li className="shortcut-row">
            <span>Ganti tema terang dan tema gelap</span>
            <kbd className="kbd-key">T</kbd>
          </li>
        </ul>
      </div>
    </dialog>
  );
};
