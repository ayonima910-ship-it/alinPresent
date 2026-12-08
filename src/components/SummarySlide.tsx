import React from 'react';
import { ProblemSlideData, TeamMemberSlot } from '../types';

interface SummarySlideProps {
  slides: ProblemSlideData[];
  members: TeamMemberSlot[];
  onJumpToSlide: (slideId: string) => void;
}

export const SummarySlide: React.FC<SummarySlideProps> = ({
  slides,
  members,
  onJumpToSlide,
}) => {
  return (
    <section className="summary-layout" aria-labelledby="summary-heading">
      <div className="summary-header">
        <div>
          <p className="folio-eyebrow">Penutup dan Referensi Cepat</p>
          <h1 id="summary-heading" className="slide-h1">
            Ikhtisar Pembahasan Bab V dan Bab VI
          </h1>
        </div>
        <span className="step-badge">Total: 9 Subbab Terpilih</span>
      </div>

      <div className="summary-table-wrap">
        <div className="summary-section-bar">
          <h2 className="section-heading" style={{ margin: 0 }}>
            Ringkasan 9 Subbab Terpilih
          </h2>
          <span className="member-nim">Pilih tombol Buka Slide untuk kembali ke pembuktian</span>
        </div>

        <table className="summary-table">
          <thead>
            <tr>
              <th scope="col">Kode</th>
              <th scope="col">Bab &amp; Subbab</th>
              <th scope="col">Hasil Akhir Matematis</th>
              <th scope="col">Status Verifikasi</th>
              <th scope="col">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {slides.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.folio}</strong>
                </td>
                <td>
                  <strong>{item.subchapterTitle}</strong> ({item.chapter === 'bab5' ? 'Bab V' : 'Bab VI'})
                </td>
                <td>{item.finalSummary}</td>
                <td>
                  <span
                    className={
                      item.statusTag === 'Solusi + Catatan Koreksi'
                        ? 'status-pill status-pill--corrected'
                        : 'status-pill'
                    }
                  >
                    {item.statusTag}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="row-jump-btn"
                    onClick={() => onJumpToSlide(item.id)}
                  >
                    Buka Slide
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="summary-team-strip" aria-labelledby="summary-team-heading">
        <h2 id="summary-team-heading" className="section-heading" style={{ margin: 0 }}>
          Tim Penyusun
        </h2>
        {members.map((member) => (
          <div key={member.slot} className="summary-team-item">
            <div>
              <strong>{member.nama || `[Isi Nama Anggota ${member.slot}]`}</strong>
            </div>
            <div className="member-nim">NIM: {member.nim || `[Isi NIM ${member.slot}]`}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
