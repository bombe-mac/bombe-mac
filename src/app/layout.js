import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "Jatin Nayyar | Full Stack Developer",
  description:
    "Full-stack developer focused on MERN and backend systems. Building real-time apps and scalable platforms with modern web technologies.",
  keywords: [
    "Jatin Nayyar",
    "Full Stack Developer",
    "MERN Stack",
    "Backend Systems",
    "Real-time Applications",
    "Web Development",
    "Portfolio"
  ],
  openGraph: {
    title: "Jatin Nayyar | Full Stack Developer",
    description:
      "Full-stack developer focused on MERN and backend systems. Building real-time apps and scalable platforms with modern web technologies.",
    url: "[ADD_MY_PORTFOLIO]",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/mascot.png" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
