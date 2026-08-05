import type { Metadata } from "next";
import "./globals.css";
import "./styles.css";

export const metadata: Metadata = {
  title: "Мой Ритм",
  description: "Расписание групп, посещаемость и учет учебных часов",
  verification: {
    yandex: 'fba6f23137b2bf5d',
    google: 'Dz1FL8Fmu2fFrdqtiuTw4GmdelyPArdlJGK53RHLiIU',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
