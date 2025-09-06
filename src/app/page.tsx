import { AniFlow } from '@/components/AniFlow';
import Footer from '@/components/Footer';
import type { AnimeStatus } from '@/lib/types';

async function getAnimeStatuses(): Promise<AnimeStatus[]> {
  try {
    const res = await fetch('https://ani-status-itachi.vercel.app/api/status', {
      next: { revalidate: 3600 }, // Revalidate every hour
    });
    if (!res.ok) {
      throw new Error('Failed to fetch anime statuses');
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function Home() {
  const animeStatuses = await getAnimeStatuses();

  return (
    <div className="relative flex flex-col min-h-screen">
      <main className="flex-1 flex items-center justify-center p-4">
        {animeStatuses.length > 0 ? (
          <AniFlow initialStatuses={animeStatuses} />
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold">Could not load anime statuses.</h2>
            <p className="text-muted-foreground">Please try again later.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
