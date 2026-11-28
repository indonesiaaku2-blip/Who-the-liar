import React, { useMemo, useState } from 'react';
import {
  Star,
  Clock,
  Users,
  Grid3X3,
  Voicemail,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Delete,
  MessageCircle,
  ChevronLeft,
  Search,
  PhoneOff,
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { CHARACTERS, EXTRA_CONTACTS } from '../data/story';
import { CharacterId, ChatId } from '../types';
import { soundEngine } from '../utils/sound';
import { Avatar } from './Avatar';

type PhoneTab = 'favorites' | 'recents' | 'contacts' | 'keypad' | 'voicemail';

const CORE_IDS: CharacterId[] = ['wira', 'nirmala', 'nugraha'];

const KEYPAD_KEYS: Array<{ digit: string; sub: string }> = [
  { digit: '1', sub: '' },
  { digit: '2', sub: 'ABC' },
  { digit: '3', sub: 'DEF' },
  { digit: '4', sub: 'GHI' },
  { digit: '5', sub: 'JKL' },
  { digit: '6', sub: 'MNO' },
  { digit: '7', sub: 'PQRS' },
  { digit: '8', sub: 'TUV' },
  { digit: '9', sub: 'WXYZ' },
  { digit: '*', sub: '' },
  { digit: '0', sub: '+' },
  { digit: '#', sub: '' },
];

export const PhoneApp: React.FC = () => {
  const { callLogs, openChat } = useGame();
  const [tab, setTab] = useState<PhoneTab>('recents');
  const [dialNumber, setDialNumber] = useState('');
  const [contactSearch, setContactSearch] = useState('');
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
  const [callingTarget, setCallingTarget] = useState<{ name: string; phone: string } | null>(null);

  const allContacts = useMemo(() => {
    const core = CORE_IDS.map((id) => ({
      id,
      name: CHARACTERS[id].name,
      phone: CHARACTERS[id].phone,
      characterId: id as CharacterId | undefined,
      color: CHARACTERS[id].color,
    }));
    const extra = EXTRA_CONTACTS.map((c) => ({
      id: c.id,
      name: c.name,
      phone: c.phone,
      characterId: undefined,
      color: c.color,
    }));
    return [...core, ...extra];
  }, []);

  const filteredContacts = useMemo(() => {
    const q = contactSearch.trim().toLowerCase();
    if (!q) return allContacts;
    return allContacts.filter(
      (c) => c.name.toLowerCase().includes(q) || c.phone.includes(q)
    );
  }, [allContacts, contactSearch]);

  const selectedContact = allContacts.find((c) => c.id === selectedContactId) || null;

  const handleDigitPress = (digit: string) => {
    soundEngine.unlock();
    soundEngine.playDTMF(digit);
    setDialNumber((prev) => (prev.length < 18 ? prev + digit : prev));
  };

  const handleStartOutgoing = (name: string, phone: string) => {
    if (!phone.trim()) return;
    soundEngine.unlock();
    soundEngine.playTap();
    setCallingTarget({ name, phone });
  };

  // Simulated outgoing call screen strictly within phone viewport
  if (callingTarget) {
    return (
      <div className="absolute inset-0 z-40 bg-gradient-to-b from-[#171c26] via-[#11151d] to-[#0a0c10] text-white flex flex-col justify-between px-6 pt-24 pb-16 select-none">
        <div className="text-center space-y-2">
          <p className="text-[13px] text-white/60">Memanggil seluler...</p>
          <h2 className="text-[28px] font-semibold tracking-tight">{callingTarget.name}</h2>
          <p className="text-[14px] text-white/70 font-mono-tabular">{callingTarget.phone}</p>
          <p className="text-[13px] text-amber-300/90 pt-4 max-w-xs mx-auto leading-relaxed">
            Nomor sedang sibuk atau berada di area koordinasi lapangan. Gunakan iMessage untuk koordinasi cepat.
          </p>
        </div>
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setCallingTarget(null);
            }}
            className="w-16 h-16 rounded-full bg-[#FF3B30] hover:bg-[#ff4d42] active:scale-90 flex items-center justify-center shadow-lg cursor-pointer"
            aria-label="Tutup panggilan"
          >
            <PhoneOff className="w-7 h-7 text-white" />
          </button>
          <span className="text-[13px] text-white/80">Akhiri</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-white text-slate-950 flex flex-col pt-12 pb-0">
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto ios-scroll">
        <div className="w-full px-4 py-1.5">
          {/* Contact Card Detail */}
          {selectedContact ? (
            <div className="space-y-5 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedContactId(null);
                }}
                className="flex items-center text-[#007AFF] text-[15.5px] font-normal cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 -ml-1" strokeWidth={2.3} />
                <span>Contacts</span>
              </button>

              <div className="flex flex-col items-center text-center pt-2">
                {selectedContact.characterId ? (
                  <Avatar characterId={selectedContact.characterId} size="xl" />
                ) : (
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-white text-xl font-bold"
                    style={{ backgroundColor: selectedContact.color }}
                  >
                    {selectedContact.name
                      .split(' ')
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join('')}
                  </div>
                )}
                <h2 className="text-[24px] font-bold text-slate-950 mt-3">
                  {selectedContact.name}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {selectedContact.characterId && (
                  <button
                    type="button"
                    onClick={() => openChat(selectedContact.characterId as ChatId)}
                    className="py-3 rounded-2xl bg-[#F2F2F7] hover:bg-slate-200/80 text-[#007AFF] flex flex-col items-center gap-1 text-[12px] font-medium cursor-pointer transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Message</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    handleStartOutgoing(selectedContact.name, selectedContact.phone)
                  }
                  className={`py-3 rounded-2xl bg-[#F2F2F7] hover:bg-slate-200/80 text-[#007AFF] flex flex-col items-center gap-1 text-[12px] font-medium cursor-pointer transition-colors ${
                    !selectedContact.characterId ? 'col-span-2' : ''
                  }`}
                >
                  <Phone className="w-5 h-5" />
                  <span>Call</span>
                </button>
              </div>

              <div className="rounded-2xl bg-[#F2F2F7] p-4 space-y-1">
                <p className="text-[11.5px] text-slate-500">Seluler</p>
                <p className="text-[15px] font-medium text-[#007AFF] font-mono-tabular">
                  {selectedContact.phone}
                </p>
              </div>
            </div>
          ) : tab === 'favorites' ? (
            <div className="space-y-3">
              <h1 className="text-[33px] font-bold tracking-tight pt-1">Favorites</h1>
              <div>
                {CORE_IDS.map((id, idx) => {
                  const char = CHARACTERS[id];
                  return (
                    <div key={id}>
                      <div className="py-3 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedContactId(id)}
                          className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer active:scale-[0.98] transition-transform"
                        >
                          <Avatar characterId={id} size="md" />
                          <div className="min-w-0">
                            <p className="text-[16px] font-semibold text-slate-950 truncate">
                              {char.name}
                            </p>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => openChat(id as ChatId)}
                          aria-label={`Chat ${char.name}`}
                          className="w-9 h-9 rounded-full bg-[#F2F2F7] hover:bg-blue-50 text-[#007AFF] flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-transform"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </button>
                      </div>
                      {idx < CORE_IDS.length - 1 && (
                        <div className="ml-[58px] h-[0.5px] bg-[#C6C6C8]/65" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : tab === 'recents' ? (
            <div className="space-y-3">
              <h1 className="text-[33px] font-bold tracking-tight pt-1">Recents</h1>
              <div>
                {callLogs.map((log, idx) => (
                  <div key={log.id}>
                    <button
                      type="button"
                      onClick={() => handleStartOutgoing(log.name, log.phone)}
                      className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 active:bg-slate-100 rounded-lg px-1 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-5 flex items-center justify-center text-slate-400 shrink-0">
                          {log.type === 'missed' ? (
                            <PhoneMissed className="w-4 h-4 text-[#FF3B30]" />
                          ) : log.type === 'incoming' ? (
                            <PhoneIncoming className="w-4 h-4 text-slate-400" />
                          ) : (
                            <PhoneOutgoing className="w-4 h-4 text-slate-400" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-[16px] font-semibold truncate ${
                              log.type === 'missed' ? 'text-[#FF3B30]' : 'text-slate-950'
                            }`}
                          >
                            {log.name}
                          </p>
                          <p className="text-[13px] text-[#8E8E93]">
                            {log.type === 'missed'
                              ? 'Panggilan Tak Terjawab'
                              : log.type === 'incoming'
                              ? 'Panggilan Masuk'
                              : 'Panggilan Keluar'}
                            {log.duration ? ` · ${log.duration}` : ''}
                          </p>
                        </div>
                      </div>
                      <span className="text-[13.5px] text-[#8E8E93] tabular-nums shrink-0">
                        {log.time}
                      </span>
                    </button>
                    {idx < callLogs.length - 1 && (
                      <div className="ml-9 h-[0.5px] bg-[#C6C6C8]/65" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : tab === 'contacts' ? (
            <div className="space-y-3">
              <h1 className="text-[33px] font-bold tracking-tight pt-1">Contacts</h1>
              <div className="flex items-center bg-[#767680]/[0.12] rounded-[10px] px-3 h-9">
                <Search className="w-4 h-4 text-[#8E8E93] mr-2 shrink-0" />
                <input
                  type="text"
                  value={contactSearch}
                  onChange={(e) => setContactSearch(e.target.value)}
                  placeholder="Search"
                  className="w-full bg-transparent text-[15px] text-slate-900 placeholder:text-[#8E8E93] focus:outline-none"
                />
              </div>
              <div>
                {filteredContacts.map((c, idx) => (
                  <div key={c.id}>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playTap();
                        setSelectedContactId(c.id);
                      }}
                      className="w-full py-2.5 flex items-center gap-3 text-left hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
                    >
                      {c.characterId ? (
                        <Avatar characterId={c.characterId} size="sm" />
                      ) : (
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0"
                          style={{ backgroundColor: c.color }}
                        >
                          {c.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-[15.5px] font-semibold text-slate-950 truncate">{c.name}</p>
                      </div>
                    </button>
                    {idx < filteredContacts.length - 1 && (
                      <div className="ml-11 h-[0.5px] bg-[#C6C6C8]/65" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : tab === 'voicemail' ? (
            <div className="space-y-4">
              <h1 className="text-[33px] font-bold tracking-tight pt-1">Voicemail</h1>
              <div className="pt-20 flex flex-col items-center justify-center text-center px-6">
                <Voicemail className="w-10 h-10 text-[#C7C7CC] mb-3" strokeWidth={1.6} />
                <p className="text-[16px] font-semibold text-slate-800">Tidak Ada Pesan Suara</p>
                <p className="text-[13.5px] text-[#8E8E93] mt-1">
                  Pesan suara dari operator akan muncul di sini.
                </p>
              </div>
            </div>
          ) : (
            /* Keypad View */
            <div className="flex flex-col items-center pt-4 pb-2">
              <div className="h-14 flex items-center justify-center px-4 w-full">
                <span className="text-[30px] font-medium tracking-wide text-slate-950 font-mono-tabular truncate">
                  {dialNumber || ' '}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-x-5 gap-y-3.5 mt-3">
                {KEYPAD_KEYS.map((k) => (
                  <button
                    key={k.digit}
                    type="button"
                    onClick={() => handleDigitPress(k.digit)}
                    className="w-[72px] h-[72px] rounded-full bg-[#E5E5EA] hover:bg-[#d8d8df] active:bg-[#c7c7d0] active:scale-95 flex flex-col items-center justify-center transition-all cursor-pointer select-none"
                  >
                    <span className="text-[27px] font-normal text-slate-950 leading-none">
                      {k.digit}
                    </span>
                    {k.sub && (
                      <span className="text-[9px] font-semibold tracking-[0.14em] text-slate-600 mt-1">
                        {k.sub}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-x-5 mt-4 items-center">
                <div className="w-[72px]" />
                <button
                  type="button"
                  onClick={() =>
                    handleStartOutgoing(dialNumber || 'Nomor Tidak Dikenal', dialNumber)
                  }
                  disabled={!dialNumber}
                  aria-label="Panggil nomor"
                  className="w-[72px] h-[72px] rounded-full bg-[#34C759] hover:bg-[#2eb850] disabled:opacity-40 active:scale-95 text-white flex items-center justify-center shadow-md transition-all cursor-pointer"
                >
                  <Phone className="w-7 h-7 fill-white" />
                </button>
                <div className="w-[72px] flex justify-center">
                  {dialNumber && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playTap();
                        setDialNumber((d) => d.slice(0, -1));
                      }}
                      aria-label="Hapus digit"
                      className="w-12 h-12 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      <Delete className="w-6 h-6" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom 5-Tab Frosted iOS Phone Bar */}
      <div className="shrink-0 bg-[#F7F7F7]/88 backdrop-blur-2xl saturate-150 border-t border-black/[0.08] pb-7">
        <div className="w-full grid grid-cols-5 pt-1.5 pb-1">
          {[
            { id: 'favorites' as PhoneTab, label: 'Favorites', Icon: Star },
            { id: 'recents' as PhoneTab, label: 'Recents', Icon: Clock },
            { id: 'contacts' as PhoneTab, label: 'Contacts', Icon: Users },
            { id: 'keypad' as PhoneTab, label: 'Keypad', Icon: Grid3X3 },
            { id: 'voicemail' as PhoneTab, label: 'Voicemail', Icon: Voicemail },
          ].map(({ id, label, Icon }) => {
            const active = tab === id && !selectedContact;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedContactId(null);
                  setTab(id);
                }}
                className={`flex flex-col items-center gap-0.5 py-1 cursor-pointer active:scale-95 transition-transform ${
                  active ? 'text-[#007AFF]' : 'text-[#8E8E93]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
