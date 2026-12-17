import Raiz, { base, visor } from "@/components/Raiz";

// Cada idioma tem o seu layout raiz para o <html lang> sair certo no arquivo estático.
export const metadata = base("pt");
export const viewport = visor;

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Raiz idioma="pt">{children}</Raiz>;
}
