import { Music2, Pause, Play, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface MusicPlayerProps {
  src: string;
  playSignal: number;
}

const MusicPlayer = ({ src, playSignal }: MusicPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (!src || playSignal === 0) return;
    void audioRef.current?.play().catch(() => setPlaying(false));
  }, [playSignal, src]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || !src) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="love-music" aria-label="Trilha sonora">
      {src ? (
        <>
          <audio
            ref={audioRef}
            src={src}
            loop
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <button
            type="button"
            className="love-icon-button"
            onClick={toggle}
            aria-label={playing ? "Pausar música" : "Tocar música"}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <Volume2 size={15} aria-hidden="true" />
          <label className="sr-only" htmlFor="love-volume">Volume da música</label>
          <input
            id="love-volume"
            className="love-music-volume"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(event) => {
              const nextVolume = Number(event.target.value);
              setVolume(nextVolume);
              if (audioRef.current) audioRef.current.volume = nextVolume;
            }}
          />
        </>
      ) : (
        <>
          <button type="button" className="love-icon-button" disabled aria-label="Trilha sonora ainda não adicionada">
            <Music2 size={16} />
          </button>
          <span className="love-music-note">Trilha preparada para o arquivo autorizado.</span>
        </>
      )}
    </div>
  );
};

export default MusicPlayer;
