import Image from 'next/image';
import { asset } from '../config/business';

export function Flower({ className = '' }) {
  return (
    <svg className={className} aria-hidden="true" width="42" height="42" viewBox="0 0 64 64" fill="none">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} d="M32 32C20 23 25 13 32 8c7 5 12 15 0 24Z" transform={`rotate(${angle} 32 32)`} stroke="currentColor" strokeWidth="1.35" />
      ))}
      <circle cx="32" cy="32" r="3" fill="currentColor" />
    </svg>
  );
}

export function Visual({ photo, label, className = '', priority = false, sizes = '(max-width: 720px) 100vw, 50vw' }) {
  if (photo) {
    return <figure className={`visual photo ${className}`} style={{ '--photo-ratio': `${photo.width} / ${photo.height}` }}>
      <Image src={asset(photo.src)} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} preload={priority} />
    </figure>;
  }

  return <figure className={`visual placeholder ${className}`}>
    <div className="ornament" aria-hidden="true"><Flower /></div>
    {label && <figcaption>{label}</figcaption>}
  </figure>;
}
