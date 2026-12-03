import { useState } from 'react';
import './TeamMemberPhoto.css';

function getInitials(name = '', initials = '') {
  if (initials && initials.trim()) {
    return initials.trim().slice(0, 2).toUpperCase();
  }
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || '?';
}

function resolveImageUrl(member) {
  const candidates = [
    member?.image,
    member?.photoKitUrl,
    member?.profileImage,
    member?.photo,
    member?.avatar,
  ];
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim() !== '') {
      return candidate.trim();
    }
  }
  return '';
}

/**
 * Standardized circular profile photo for SDC team members.
 * Supports local assets, direct URLs, and uploaded data/blob URLs,
 * with custom object-position framing and an initials fallback on error.
 */
export default function TeamMemberPhoto({ member, className = '' }) {
  const imageUrl = resolveImageUrl(member);
  const [failedUrl, setFailedUrl] = useState('');
  const imageError = failedUrl === imageUrl;

  const accentColor = member?.color || '#2979ff';
  const objectPosition =
    member?.objectPosition ||
    member?.imagePosition ||
    member?.photoPosition ||
    'center';
  const displayInitials = getInitials(member?.name, member?.initials);
  const showImage = imageUrl !== '' && !imageError;

  return (
    <div
      className={`team-member-photo ${className}`.trim()}
      style={{ '--ac': accentColor }}
    >
      {showImage ? (
        <img
          src={imageUrl}
          alt={member?.name || 'Team member'}
          className="team-member-photo__img"
          style={{ objectPosition }}
          decoding="async"
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <div
          className="team-member-photo__fallback"
          aria-label={member?.name ? `${member.name} avatar` : 'Team member avatar'}
        >
          <span className="team-member-photo__initials">{displayInitials}</span>
          <div className="team-member-photo__shine" />
        </div>
      )}
    </div>
  );
}
