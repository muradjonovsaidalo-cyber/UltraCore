import lightBg from '../assets/4879243.jpg';
import darkBg from '../assets/Gemini_Generated_Image.jpeg';
import { useStore } from '../context/StoreContext';

export default function BackgroundPattern() {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        backgroundImage: `url(${isDark ? darkBg : lightBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    />
  );
}
