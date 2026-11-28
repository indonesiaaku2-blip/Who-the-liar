import React from 'react';
import { Cloud, CloudMoon, CloudSun, Droplets, Eye, Sun, Wind } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const WeatherApp: React.FC = () => {
  const { babak } = useGame();
  const isNight = babak === 1;

  const currentTemp = isNight ? '28°' : '25°';
  const condition = isNight ? 'Berawan Sebagian' : 'Cerah Berawan';
  const highLow = isNight ? 'T: 32°  R: 25°' : 'T: 33°  R: 24°';

  const hourlyForecast = isNight
    ? [
        { hour: 'Skrg', icon: CloudMoon, temp: '28°' },
        { hour: '20', icon: CloudMoon, temp: '27°' },
        { hour: '21', icon: Cloud, temp: '26°' },
        { hour: '22', icon: Cloud, temp: '26°' },
        { hour: '23', icon: CloudMoon, temp: '25°' },
        { hour: '00', icon: CloudMoon, temp: '25°' },
      ]
    : [
        { hour: 'Skrg', icon: CloudSun, temp: '25°' },
        { hour: '07', icon: CloudSun, temp: '26°' },
        { hour: '08', icon: Sun, temp: '28°' },
        { hour: '09', icon: Sun, temp: '30°' },
        { hour: '10', icon: CloudSun, temp: '31°' },
        { hour: '11', icon: CloudSun, temp: '32°' },
      ];

  const tenDayForecast = [
    { day: 'Hari Ini', icon: CloudSun, low: '24°', high: '33°', barLeft: '18%', barWidth: '64%' },
    { day: 'Min', icon: CloudSun, low: '25°', high: '32°', barLeft: '24%', barWidth: '55%' },
    { day: 'Sen', icon: Cloud, low: '24°', high: '31°', barLeft: '16%', barWidth: '52%' },
    { day: 'Sel', icon: Sun, low: '25°', high: '33°', barLeft: '22%', barWidth: '60%' },
    { day: 'Rab', icon: CloudSun, low: '24°', high: '32°', barLeft: '18%', barWidth: '58%' },
    { day: 'Kam', icon: CloudSun, low: '25°', high: '32°', barLeft: '22%', barWidth: '56%' },
    { day: 'Jum', icon: Cloud, low: '24°', high: '30°', barLeft: '15%', barWidth: '48%' },
    { day: 'Sab', icon: CloudSun, low: '24°', high: '31°', barLeft: '18%', barWidth: '54%' },
    { day: 'Min', icon: Sun, low: '25°', high: '33°', barLeft: '24%', barWidth: '62%' },
    { day: 'Sen', icon: CloudSun, low: '25°', high: '32°', barLeft: '20%', barWidth: '56%' },
  ];

  return (
    <div
      className={`w-full h-full text-white flex flex-col pt-12 pb-8 ${
        isNight
          ? 'bg-gradient-to-b from-[#13223b] via-[#1b3152] to-[#0e192b]'
          : 'bg-gradient-to-b from-[#2c537e] via-[#3a689b] to-[#1e3a5f]'
      }`}
    >
      <div className="w-full flex-1 overflow-y-auto ios-scroll px-5 pb-4 space-y-4">
        {/* Main City Temperature Hero */}
        <div className="text-center pt-5 pb-2">
          <p className="text-[28px] font-normal tracking-tight leading-tight">Jakarta Pusat</p>
          <p className="text-[80px] font-extralight tracking-tighter leading-none mt-1 tabular-nums">
            {currentTemp}
          </p>
          <p className="text-[16px] font-medium text-white/90 mt-1">{condition}</p>
          <p className="text-[15px] font-medium text-white/80 mt-0.5 tabular-nums">{highLow}</p>
        </div>

        {/* Hourly Forecast Card */}
        <div className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/15 p-3.5 space-y-3">
          <p className="text-[12px] font-medium text-white/75 border-b border-white/12 pb-2">
            {isNight
              ? 'Berawan sebagian sepanjang malam. Angin tenang dari timur laut.'
              : 'Cerah berawan sepanjang pagi dengan suhu naik bertahap menjelang siang.'}
          </p>
          <div className="grid grid-cols-6 gap-2 text-center">
            {hourlyForecast.map((slot) => {
              const Icon = slot.icon;
              return (
                <div key={slot.hour} className="flex flex-col items-center gap-2 py-1">
                  <span className="text-[12.5px] font-medium text-white/85 tabular-nums">
                    {slot.hour}
                  </span>
                  <Icon className="w-5 h-5 text-white" strokeWidth={1.8} />
                  <span className="text-[15px] font-semibold tabular-nums">{slot.temp}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 10-Day Forecast Card */}
        <div className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/15 p-3.5 space-y-2">
          <p className="text-[11.5px] font-semibold uppercase tracking-wider text-white/65">
            Prakiraan 10 Hari
          </p>
          <div className="divide-y divide-white/10">
            {tenDayForecast.map((row, idx) => {
              const Icon = row.icon;
              return (
                <div key={`${row.day}-${idx}`} className="py-2.5 flex items-center gap-3 text-[14.5px]">
                  <span className="w-16 font-medium text-white shrink-0">{row.day}</span>
                  <Icon className="w-4 h-4 text-amber-200 shrink-0" />
                  <span className="w-8 text-right text-white/65 tabular-nums shrink-0">{row.low}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-black/25 relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-amber-300 to-orange-400"
                      style={{ left: row.barLeft, width: row.barWidth }}
                    />
                  </div>
                  <span className="w-8 text-right font-semibold tabular-nums shrink-0">{row.high}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weather Metric Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/15 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-white/65">
              <Droplets className="w-3.5 h-3.5" />
              <span>Kelembapan</span>
            </div>
            <p className="text-[26px] font-medium tabular-nums">{isNight ? '78%' : '74%'}</p>
            <p className="text-[12px] text-white/75">Titik embun 22° saat ini</p>
          </div>

          <div className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/15 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-white/65">
              <Wind className="w-3.5 h-3.5" />
              <span>Angin</span>
            </div>
            <p className="text-[26px] font-medium tabular-nums">12 km/j</p>
            <p className="text-[12px] text-white/75">Arah Timur Laut</p>
          </div>

          <div className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/15 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-white/65">
              <Sun className="w-3.5 h-3.5" />
              <span>Indeks UV</span>
            </div>
            <p className="text-[26px] font-medium tabular-nums">{isNight ? '0' : '3'}</p>
            <p className="text-[12px] text-white/75">{isNight ? 'Rendah' : 'Sedang'}</p>
          </div>

          <div className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/15 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-white/65">
              <Eye className="w-3.5 h-3.5" />
              <span>Jarak Pandang</span>
            </div>
            <p className="text-[26px] font-medium tabular-nums">10 km</p>
            <p className="text-[12px] text-white/75">Pandangan kota jelas</p>
          </div>
        </div>
      </div>
    </div>
  );
};
