import { useEffect, useRef } from 'react';
import './StoryFilm.css';

// A poster can paint immediately. Attach a stream only for a visible, active film.
export default function StoryFilm({ source, className, reduceMotion, priority = false }) {
  const video = useRef(null);
  const poster = source + (matchMedia('(max-width: 640px)').matches ? '-800.webp' : '.webp');

  useEffect(() => {
    const film = video.current;
    const connection = navigator.connection;
    let visible = false;

    function sync() {
      if (
        !visible ||
        document.hidden ||
        reduceMotion ||
        connection?.saveData ||
        /2g/.test(connection?.effectiveType) ||
        document.readyState !== 'complete'
      ) {
        film.pause();
        return;
      }
      if (!film.src) {
        film.src = source + (film.canPlayType('video/webm; codecs="vp9"') ? '.webm' : '.mp4');
      }
      film.play().catch(() => {}); // Autoplay policy may leave the poster in place.
    }

    function fallback() {
      if (film.src.endsWith('.webm') && visible) {
        film.src = source + '.mp4';
        sync();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !film.poster) film.poster = poster;
      sync();
    });
    observer.observe(film);
    window.addEventListener('load', sync);
    document.addEventListener('visibilitychange', sync);
    connection?.addEventListener('change', sync);
    film.addEventListener('error', fallback);
    return () => {
      observer.disconnect();
      window.removeEventListener('load', sync);
      document.removeEventListener('visibilitychange', sync);
      connection?.removeEventListener('change', sync);
      film.removeEventListener('error', fallback);
      film.pause();
    };
  }, [source, poster, reduceMotion]);

  return (
    <video
      ref={video}
      className={className}
      muted
      playsInline
      loop
      aria-hidden="true"
      poster={priority ? poster : undefined}
      preload="none"
    />
  );
}
