import {useState} from 'react';
import {Sparkles} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#2E0B16] via-[#1B1311] to-[#120F0E] flex flex-col items-center justify-center p-6 text-center border border-[#C6A25E]/25"
      >
        <Sparkles className="w-6 h-6 text-[#DFC48C] mb-3" strokeWidth={1.5} />
        <p className="font-serif text-lg text-[#FBF9F5]">{title || 'Elegant Event'}</p>
        <p className="mt-1 text-xs text-[#DFC48C]/80">Kalyani Luxury Wedding Atelier</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
