import { TeamMemberSlot } from '../types';

const STORAGE_KEY = 'alin_16tko3033_team_v1';

/**
 * Isi nama dan NIM anggota kelompok secara permanen di bawah ini jika ingin
 * tersimpan langsung di kode sumber, atau ubah melalui tombol "Isi Data Kelompok"
 * pada slide sampul saat presentasi berlangsung.
 */
export const DEFAULT_TEAM_MEMBERS: TeamMemberSlot[] = [
  { slot: 1, nama: '', nim: '' },
  { slot: 2, nama: '', nim: '' },
  { slot: 3, nama: '', nim: '' },
  { slot: 4, nama: '', nim: '' },
];

export function loadTeamMembers(): TeamMemberSlot[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_TEAM_MEMBERS.map((m) => ({ ...m }));
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== 4) {
      return DEFAULT_TEAM_MEMBERS.map((m) => ({ ...m }));
    }
    return DEFAULT_TEAM_MEMBERS.map((fallback, idx) => {
      const item = parsed[idx] as Partial<TeamMemberSlot> | undefined;
      return {
        slot: fallback.slot,
        nama: typeof item?.nama === 'string' ? item.nama : fallback.nama,
        nim: typeof item?.nim === 'string' ? item.nim : fallback.nim,
      };
    });
  } catch {
    return DEFAULT_TEAM_MEMBERS.map((m) => ({ ...m }));
  }
}

export function saveTeamMembers(members: TeamMemberSlot[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi peramban.
  }
}

export function resetTeamMembers(): TeamMemberSlot[] {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi peramban.
  }
  return DEFAULT_TEAM_MEMBERS.map((m) => ({ ...m }));
}
