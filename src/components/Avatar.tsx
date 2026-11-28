import React, { useState } from 'react';
import { CHARACTERS } from '../data/story';
import { CharacterId } from '../types';

interface AvatarProps {
  characterId: CharacterId;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-xl',
};

export const Avatar: React.FC<AvatarProps> = ({ characterId, size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const profile = CHARACTERS[characterId];
  const initials = profile.name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <div
      className={`${SIZE_MAP[size]} rounded-full overflow-hidden shrink-0 flex items-center justify-center font-semibold text-white select-none ${className}`}
      style={{ backgroundColor: profile.color }}
    >
      {profile.avatar && !imgError ? (
        <img
          src={profile.avatar}
          alt={profile.name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

export const GroupAvatar: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const containerSize =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-11 h-11';

  return (
    <div
      className={`${containerSize} rounded-full bg-slate-200/90 relative shrink-0 overflow-hidden border border-black/5`}
    >
      <div className="absolute top-1 left-1 w-[52%] h-[52%] rounded-full overflow-hidden ring-1 ring-white">
        <Avatar characterId="wira" size="xs" className="w-full h-full" />
      </div>
      <div className="absolute top-1 right-1 w-[46%] h-[46%] rounded-full overflow-hidden ring-1 ring-white">
        <Avatar characterId="nirmala" size="xs" className="w-full h-full" />
      </div>
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[48%] h-[48%] rounded-full overflow-hidden ring-1 ring-white">
        <Avatar characterId="nugraha" size="xs" className="w-full h-full" />
      </div>
    </div>
  );
};
