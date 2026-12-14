import "./globals.css";

export const metadata = {
  title: "Hanif Arifandi | Portofolio",
  description: "Portofolio Hanif Arifandi Zulfikar — Mahasiswa Teknik Komputer, pengembang web, dan kreator digital.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
