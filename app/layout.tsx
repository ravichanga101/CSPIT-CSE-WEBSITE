// app/layout.tsx
// Replaces the <head>/<body> from header.php and closing tags in footer.php

import type { Metadata } from "next";
import { data } from "@/config/site_data";
import "./globals.css";

export const metadata: Metadata = {
  title: `CSPIT - ${data.name_of_dept}`,
  description: `Department of ${data.name_of_dept}, CSPIT, CHARUSAT`,
  icons: {
    icon: "/img/favicon.png",
    apple: "/img/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — matching original header.php */}
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;700&family=Raleway:wght@300;400;500;700;800&family=Montserrat:wght@300;400;700&family=Noto+Serif&display=swap"
          rel="stylesheet"
        />
        {/* Font Awesome 4 (fa-* icons used throughout all sections) */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
        />
        {/* Ionicons 2 (ion-* icons used in contact_us, career_development) */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/ionicons/2.0.1/css/ionicons.min.css"
        />
      </head>
      <body id="body">{children}</body>
    </html>
  );
}
