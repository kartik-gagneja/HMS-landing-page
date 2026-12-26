import { useEffect, useRef } from 'react';
import './StoryFilm.css';

// A poster can paint immediately. Attach a stream only for a visible, active film.
export default function StoryFilm({ source, className, reduceMotion, priority = false }) {
  const video = useRef(null);
  // Keep the same encode through rotation to avoid restarting an active loop.
  const portrait = useRef(matchMedia('(max-width: 640px) and (orientation: portrait)').matches);
  const base = source + (portrait.current ? '-mobile' : '');
  const poster = base + '.webp';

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
      if (!film.src) film.src = base + '.mp4';
      film.play().catch(() => {}); // Autoplay policy may leave the poster in place.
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
    return () => {
      observer.disconnect();
      window.removeEventListener('load', sync);
      document.removeEventListener('visibilitychange', sync);
      connection?.removeEventListener('change', sync);
      film.pause();
    };
  }, [base, poster, reduceMotion]);

  return (
    <video
      ref={video}
      className={className}
      muted
      controls={false}
      disablePictureInPicture
      playsInline
      loop
      aria-hidden="true"
      poster={priority ? poster : undefined}
      preload="none"
    />
  );
}
