import { Lato } from "next/font/google";
import "./globals.css";
import Providers from "./Providers"; //
import Navbar from "./clinify/components/navbar";
const lato = Lato({
  subsets: ["latin"],
  weight: ["400"],
    style: ["italic"], // Regular
});
 export const metadata = {
  title: "Clinify",
  description: "My website",
   icons: {
    icon: "/favicon.png",
  },

};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={lato.className}>
      <body className="antialiased min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
