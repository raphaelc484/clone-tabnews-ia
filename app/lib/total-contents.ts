/**
 * Server-side function to fetch total contents from TabNews API.
 * This runs on the server during SSR/SSG, eliminating client-side waterfall.
 */
export async function getTotalContents(): Promise<number | null> {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new",
      {
        // Cache for 5 minutes (ISR) - Next.js will revalidate at most every 5 minutes
        next: { revalidate: 300 },
      },
    );

    if (!response.ok) {
      throw new Error(`TabNews API responded with ${response.status}`);
    }

    const totalRows = response.headers.get("x-pagination-total-rows");

    if (totalRows) {
      return parseInt(totalRows, 10);
    }

    // Fallback if header not present
    const contents = await response.json();
    return contents.length;
  } catch (error) {
    console.error("Erro ao buscar total de conteúdos:", error);
    return null;
  }
}