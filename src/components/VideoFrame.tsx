import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

/** Menerima link YouTube (watch, youtu.be, shorts, embed, live) atau ID 11 karakter. */
export function getYouTubeId(input: string) {
  const value = input.trim();
  if (/^[\w-]{11}$/.test(value)) return value;
  const match = value.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/);
  return match ? match[1] : '';
}

let apiPromise: Promise<any> | null = null;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(script);
  });
  return apiPromise;
}

export default function VideoFrame({ videoId }: { videoId: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<any>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const params = new URLSearchParams({
    enablejsapi: '1',
    autoplay: '1',
    mute: '1',
    controls: '0',
    disablekb: '1',
    fs: '0',
    iv_load_policy: '3',
    loop: '1',
    playlist: videoId,
    playsinline: '1',
    rel: '0',
    origin: window.location.origin,
  });

  useEffect(() => {
    let cancelled = false;
    loadYouTubeApi().then((YT) => {
      if (cancelled || !iframeRef.current) return;
      playerRef.current = new YT.Player(iframeRef.current, {
        events: {
          onReady: (e: any) => {
            setReady(true);
            e.target.mute();
            e.target.playVideo();
          },
          onStateChange: (e: any) => {
            setPlaying(e.data === YT.PlayerState.PLAYING);
            if (e.data === YT.PlayerState.ENDED) e.target.playVideo();
          },
        },
      });
    });
    return () => {
      // Iframe dikelola React, jadi player tidak perlu di-destroy().
      cancelled = true;
      playerRef.current = null;
    };
  }, [videoId]);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (playing) player.pauseVideo();
    else player.playVideo();
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    if (muted) {
      player.unMute();
      player.setVolume(100);
      player.playVideo();
    } else {
      player.mute();
    }
    setMuted(!muted);
  };

  const button =
    'glass-strong inline-flex items-center gap-2 rounded-full p-2.5 font-mono text-[11px] text-slate-200 transition hover:text-emerald-300 disabled:opacity-50 md:px-4';

  return (
    <>
      {/*
        Iframe dibuat 3x lebih tinggi dari bingkai: gambar video tetap pas di tengah,
        sedangkan judul, nama channel, dan logo YouTube berada di luar area terlihat.
      */}
      <div className="pointer-events-none absolute inset-0 scale-105 overflow-hidden">
        <iframe
          ref={iframeRef}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?${params}`}
          className="pointer-events-none absolute left-0 top-[-100%] h-[300%] w-full border-0"
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          title="Video intro"
        />
      </div>

      {/* Sampul saat video belum berjalan / dijeda, menutup tampilan bawaan YouTube */}
      <div
        className={`absolute inset-0 bg-obsidian-950 transition-opacity duration-300 ${playing ? 'opacity-0' : 'opacity-100'}`}
        aria-hidden
      >
        <img
          src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
          alt=""
          className="h-full w-full object-cover opacity-50"
        />
      </div>

      <div className="absolute bottom-3 right-3 z-20 flex gap-2 md:bottom-5 md:right-5">
        <button onClick={togglePlay} disabled={!ready} className={button} aria-label={playing ? 'Jeda video' : 'Putar video'}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          <span className="hidden md:inline">{playing ? 'Jeda' : 'Putar'}</span>
        </button>
        <button onClick={toggleMute} disabled={!ready} className={button} aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          <span className="hidden md:inline">{muted ? 'Aktifkan Suara' : 'Bisukan'}</span>
        </button>
      </div>
    </>
  );
}
