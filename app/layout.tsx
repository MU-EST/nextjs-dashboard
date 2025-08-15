import "@/app/ui/global.css";
import { inter } from '@/app/ui/font';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {
        // adding the Tailwind antialiased class which smooths out the font. It's not necessary to use this class, but it adds a nice touch.
      }
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
