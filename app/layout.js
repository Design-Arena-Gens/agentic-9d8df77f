import './globals.css';
import { Noto_Serif } from 'next/font/google';

const kazakhFont = Noto_Serif({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700'],
  variable: '--font-kazakh'
});

export const metadata = {
  title: 'KazInform | Жаңалықтар',
  description: 'Қазақы нақыштағы жаңалықтар лентасы'
};

export default function RootLayout({ children }) {
  return (
    <html lang="kk" className={kazakhFont.variable}>
      <body>{children}</body>
    </html>
  );
}
