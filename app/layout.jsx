import { Lora } from "next/font/google";
import "./globals.css";

const lora = Lora({ subsets: ["latin"] });


export const metadata = {
  title: "Sarah & Dani - Nuestra Boda",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="antialiased scroll-smooth">
      <body className={lora.className}>{children}</body>
    </html>
  );
}
