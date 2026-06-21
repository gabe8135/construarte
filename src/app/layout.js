import "./globals.css";

export const metadata = {
  title: "Construarte | Obras com acabamento premium",
  description:
    "Construarte: hidraulica, eletrica, carpintaria, decks e obras completas do projeto ao acabamento.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
