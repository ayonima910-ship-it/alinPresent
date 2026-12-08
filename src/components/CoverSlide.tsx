import React, { useEffect, useState } from 'react';
import { FilterScope, TeamMemberSlot } from '../types';

interface CoverSlideProps {
  members: TeamMemberSlot[];
  onSaveMembers: (next: TeamMemberSlot[]) => void;
  onResetMembers: () => void;
  onStartScope: (scope: FilterScope, targetSlideId: string) => void;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({
  members,
  onSaveMembers,
  onResetMembers,
  onStartScope,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<TeamMemberSlot[]>(members);

  useEffect(() => {
    setDraft(members);
  }, [members]);

  const handleFieldChange = (slot: 1 | 2 | 3 | 4, field: 'nama' | 'nim', value: string): void => {
    setDraft((prev) =>
      prev.map((item) => (item.slot === slot ? { ...item, [field]: value } : item)),
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    onSaveMembers(draft.map((m) => ({ ...m, nama: m.nama.trim(), nim: m.nim.trim() })));
    setIsEditing(false);
  };

  const handleReset = (): void => {
    onResetMembers();
    setIsEditing(false);
  };

  return (
    <section className="cover-grid" aria-labelledby="cover-heading">
      <div className="cover-intro">
        <div>
          <p className="folio-eyebrow">Mata Kuliah Aljabar Linear (16TKO3033)</p>
          <h1 id="cover-heading" className="cover-h1">
            Pembahasan Soal Terpilih Ruang Vektor dan Ruang Hasil Kali Dalam
          </h1>
          <p className="cover-lead">
            Sajian langkah demi langkah untuk 9 subbab inti dari Bab V dan Bab VI berdasarkan
            materi kuliah ALIN-5 dan ALIN-6 serta verifikasi matematis terhadap solusi referensi.
          </p>

          <h2 className="section-heading">Cakupan Materi Presentasi</h2>
          <div className="scope-list">
            <div className="scope-box">
              <p className="scope-box-title">Bab V: Ruang Vektor (6 Subbab)</p>
              <p className="scope-box-text">
                Sifat Ruang Vektor, Kombinasi Linier, Membangun dan Bebas Linier, Basis dan
                Dimensi, Ruang Baris, Kolom, dan Nol, serta Rank dan Nulitas.
              </p>
            </div>
            <div className="scope-box">
              <p className="scope-box-title">Bab VI: Ruang Hasil Kali Dalam (3 Subbab)</p>
              <p className="scope-box-text">
                Hasil Kali Dalam, Sudut, Keortogonalan dan Basis Ortonormal, serta Proses
                Gram-Schmidt (dikecualikan Perubahan Basis dan Latihan akhir PDF).
              </p>
            </div>
          </div>
        </div>

        <div className="cover-cta-row">
          <button
            type="button"
            className="nav-btn nav-btn--primary"
            onClick={() => onStartScope('bab5', 'v-1')}
          >
            Mulai Bab V: Ruang Vektor
          </button>
          <button
            type="button"
            className="nav-btn"
            onClick={() => onStartScope('bab6', 'vi-1')}
          >
            Buka Bab VI: Ruang Hasil Kali Dalam
          </button>
          <button
            type="button"
            className="nav-btn"
            onClick={() => onStartScope('all', 'summary')}
          >
            Lihat Ikhtisar 9 Subbab
          </button>
        </div>
      </div>

      <aside className="team-panel" aria-labelledby="team-heading">
        <div className="team-panel-header">
          <h2 id="team-heading" className="section-heading" style={{ margin: 0 }}>
            Anggota Kelompok (4 Slot)
          </h2>
          {!isEditing && (
            <button
              type="button"
              className="util-btn"
              onClick={() => setIsEditing(true)}
            >
              Isi Data Kelompok
            </button>
          )}
        </div>

        {isEditing ? (
          <form className="member-form" onSubmit={handleSubmit}>
            {draft.map((member) => (
              <div key={member.slot} className="member-form-row">
                <div className="field-group">
                  <label className="field-label" htmlFor={`nama-slot-${member.slot}`}>
                    Nama Anggota {member.slot}
                  </label>
                  <input
                    id={`nama-slot-${member.slot}`}
                    type="text"
                    className="field-input"
                    value={member.nama}
                    placeholder={`[Isi Nama Anggota ${member.slot}]`}
                    onChange={(e) => handleFieldChange(member.slot, 'nama', e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor={`nim-slot-${member.slot}`}>
                    NIM Anggota {member.slot}
                  </label>
                  <input
                    id={`nim-slot-${member.slot}`}
                    type="text"
                    className="field-input"
                    value={member.nim}
                    placeholder={`[Isi NIM ${member.slot}]`}
                    onChange={(e) => handleFieldChange(member.slot, 'nim', e.target.value)}
                  />
                </div>
              </div>
            ))}

            <div className="team-form-actions">
              <button type="button" className="util-btn" onClick={handleReset}>
                Reset Placeholder
              </button>
              <div className="footer-group">
                <button
                  type="button"
                  className="util-btn"
                  onClick={() => {
                    setDraft(members);
                    setIsEditing(false);
                  }}
                >
                  Batal
                </button>
                <button type="submit" className="nav-btn nav-btn--primary">
                  Simpan Data
                </button>
              </div>
            </div>
          </form>
        ) : (
          <>
            <div className="team-slots-grid">
              {members.map((member) => {
                const hasName = member.nama.length > 0;
                const hasNim = member.nim.length > 0;
                return (
                  <div key={member.slot} className="member-card">
                    <span className="member-slot-index">Anggota {member.slot}</span>
                    <div className="member-meta">
                      <span className={hasName ? 'member-name' : 'member-name member-name--empty'}>
                        {hasName ? member.nama : `[Isi Nama Anggota ${member.slot}]`}
                      </span>
                      <span className="member-nim">
                        NIM: {hasNim ? member.nim : `[Isi NIM ${member.slot}]`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="team-note">
              Slot di atas dapat diisi manual melalui tombol Isi Data Kelompok atau langsung di
              berkas src/data/team.ts.
            </p>
          </>
        )}
      </aside>
    </section>
  );
};
