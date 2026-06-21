import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Pulse Gym Mowa | Best Gym in Mowa Raipur',
  description: 'Join Pulse Gym Mowa, a modern fitness center in Raipur offering strength training, weight loss programs, cardio workouts, personal training, and body transformation programs.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
