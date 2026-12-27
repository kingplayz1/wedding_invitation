// Royal Wedding Music Controller:
// Plays the YouTube instrumental ("Jashn-e-Bahara", video ID cQxeYih6a4U)
// via the official YouTube IFrame Player API with soft fade-in, seamless loop,
// and play/pause controls (or a custom MP3 URL if configured in Host Console).

const DEFAULT_YOUTUBE_VIDEO_ID = 'cQxeYih6a4U';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (vol: number) => void;
  getVolume: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          height?: string | number;
          width?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number; target: YTPlayer }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

class RoyalMusicEngine {
  private ytPlayer: YTPlayer | null = null;
  private ytReady = false;
  private ytFailed = false;
  private ytLoadingPromise: Promise<boolean> | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private customUrl = '';
  private isPlayingState = false;
  private fadeTimer: number | null = null;
  private stateListeners = new Set<(playing: boolean) => void>();

  onPlayStateChange(cb: (playing: boolean) => void): () => void {
    this.stateListeners.add(cb);
    return () => {
      this.stateListeners.delete(cb);
    };
  }

  private notify(playing: boolean) {
    this.isPlayingState = playing;
    this.stateListeners.forEach((cb) => cb(playing));
  }

  setCustomUrl(url?: string) {
    const clean = (url || '').trim();
    if (clean === this.customUrl) return;
    const wasPlaying = this.isPlayingState;
    this.pause();
    this.customUrl = clean;
    if (wasPlaying) {
      void this.play();
    }
  }

  getPlaying(): boolean {
    return this.isPlayingState;
  }

  private ensureYouTubePlayer(): Promise<boolean> {
    if (this.ytReady && this.ytPlayer) return Promise.resolve(true);
    if (this.ytFailed) return Promise.resolve(false);
    if (this.ytLoadingPromise) return this.ytLoadingPromise;

    this.ytLoadingPromise = new Promise<boolean>((resolve) => {
      const mountPlayer = () => {
        if (!window.YT?.Player) {
          this.ytFailed = true;
          resolve(false);
          return;
        }
        let container = document.getElementById('royal-yt-audio-host');
        if (!container) {
          container = document.createElement('div');
          container.id = 'royal-yt-audio-host';
          container.style.position = 'fixed';
          container.style.width = '1px';
          container.style.height = '1px';
          container.style.left = '-9999px';
          container.style.top = '-9999px';
          container.style.opacity = '0';
          container.style.pointerEvents = 'none';
          document.body.appendChild(container);
        }

        const inner = document.createElement('div');
        container.innerHTML = '';
        container.appendChild(inner);

        try {
          this.ytPlayer = new window.YT.Player(inner, {
            width: 1,
            height: 1,
            videoId: DEFAULT_YOUTUBE_VIDEO_ID,
            playerVars: {
              autoplay: 0,
              controls: 0,
              loop: 1,
              playlist: DEFAULT_YOUTUBE_VIDEO_ID,
              playsinline: 1,
              rel: 0,
              modestbranding: 1,
              origin: window.location.origin,
            },
            events: {
              onReady: (ev) => {
                this.ytReady = true;
                ev.target.setVolume(0);
                resolve(true);
              },
              onStateChange: (ev) => {
                const state = window.YT?.PlayerState;
                if (!state) return;
                if (ev.data === state.ENDED) {
                  ev.target.playVideo();
                } else if (ev.data === state.PLAYING) {
                  this.notify(true);
                } else if (ev.data === state.PAUSED) {
                  this.notify(false);
                }
              },
              onError: () => {
                this.ytFailed = true;
                resolve(false);
              },
            },
          });
        } catch {
          this.ytFailed = true;
          resolve(false);
        }
      };

      if (window.YT?.Player) {
        mountPlayer();
        return;
      }

      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        mountPlayer();
      };

      if (!document.getElementById('youtube-iframe-api-script')) {
        const tag = document.createElement('script');
        tag.id = 'youtube-iframe-api-script';
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        tag.onerror = () => {
          this.ytFailed = true;
          resolve(false);
        };
        document.head.appendChild(tag);
      }

      window.setTimeout(() => {
        if (!this.ytReady) {
          resolve(false);
        }
      }, 6000);
    });

    return this.ytLoadingPromise;
  }

  async play(): Promise<boolean> {
    if (this.customUrl) {
      try {
        if (!this.audioEl || this.audioEl.src !== this.customUrl) {
          this.audioEl = new Audio(this.customUrl);
          this.audioEl.loop = true;
          this.audioEl.volume = 0;
        }
        await this.audioEl.play();
        this.notify(true);
        this.fadeInHtmlAudio();
        return true;
      } catch {
        // Fall through to YouTube track
      }
    }

    const ready = await this.ensureYouTubePlayer();
    if (ready && this.ytPlayer) {
      try {
        this.ytPlayer.setVolume(0);
        this.ytPlayer.playVideo();
        this.notify(true);
        this.fadeInYouTubeAudio();
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }

  pause() {
    if (this.fadeTimer) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }
    this.notify(false);
  }

  private fadeInYouTubeAudio() {
    if (!this.ytPlayer) return;
    if (this.fadeTimer) window.clearInterval(this.fadeTimer);
    let vol = 1;
    this.ytPlayer.setVolume(vol);
    this.fadeTimer = window.setInterval(() => {
      if (!this.ytPlayer || !this.isPlayingState) {
        if (this.fadeTimer) window.clearInterval(this.fadeTimer);
        return;
      }
      vol = Math.min(16, vol + 1);
      try {
        this.ytPlayer.setVolume(vol);
      } catch {
        // ignore
      }
      if (vol >= 16 && this.fadeTimer) {
        window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, 180);
  }

  private fadeInHtmlAudio() {
    if (!this.audioEl) return;
    if (this.fadeTimer) window.clearInterval(this.fadeTimer);
    let vol = 0.01;
    this.audioEl.volume = vol;
    this.fadeTimer = window.setInterval(() => {
      if (!this.audioEl || !this.isPlayingState) {
        if (this.fadeTimer) window.clearInterval(this.fadeTimer);
        return;
      }
      vol = Math.min(0.15, vol + 0.015);
      this.audioEl.volume = vol;
      if (vol >= 0.15 && this.fadeTimer) {
        window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, 180);
  }
}

export const royalMusic = new RoyalMusicEngine();
