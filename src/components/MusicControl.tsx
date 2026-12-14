import { Music, Volume2, VolumeX } from 'lucide-react';

interface MusicControlProps {
  isPlaying: boolean;
  isMuted: boolean;
  onToggleMusic: () => void;
  onToggleMute: () => void;
}

export function MusicControl({
  isPlaying,
  isMuted,
  onToggleMusic,
  onToggleMute,
}: MusicControlProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isPlaying ? 'Pause garden melody' : 'Play garden melody'}
        aria-pressed={isPlaying && !isMuted}
        className="lg-utility-btn"
      >
        <Music className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{isPlaying && !isMuted ? 'Music On' : 'Music'}</span>
      </button>

      {isPlaying && (
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          aria-pressed={isMuted}
          className="lg-utility-btn"
          style={{ padding: '0 10px' }}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
