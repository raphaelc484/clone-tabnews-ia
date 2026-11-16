import { getTotalContents } from "./lib/total-contents";
import ConfettiAnimation from "./components/ConfettiAnimation";
import styles from "./page.module.css";

export const metadata = {
  title: "clone-tabnews-ia - Reconstruindo o TabNews",
  description:
    "Estamos reconstruindo o TabNews, um lugar na internet para quem trabalha com tecnologia e precisa consumir conteúdos com valor concreto.",
  openGraph: {
    title: "clone-tabnews-ia - Reconstruindo o TabNews",
    description:
      "Estamos reconstruindo o TabNews, um lugar na internet para quem trabalha com tecnologia.",
    type: "website",
    locale: "pt_BR",
    siteName: "clone-tabnews-ia",
  },
};

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main className={styles.main}>
      <ConfettiAnimation />

      <h1 className={styles.title}>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </h1>

      {totalContents !== null && (
        <p className={styles.stats}>
          Total de conteúdos publicados no TabNews:{' '}
          <strong>{totalContents.toLocaleString("pt-BR")}</strong>
        </p>
      )}

      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
      >
        Acessar o TabNews oficial →
      </a>
    </main>
  );
}
