import { getTotalContents } from './lib/total-contents';
import ConfettiAnimation from './components/ConfettiAnimation';
import styles from './page.module.css';

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main className={styles.main}>
      <ConfettiAnimation />

      <h1 className={styles.title}>Página quebrada de propósito</h1>

      {totalContents !== null && (
        <p className={styles.stats}>
          Total de conteúdos publicados no TabNews:{' '}
          <strong>{totalContents.toLocaleString('pt-BR')}</strong>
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
