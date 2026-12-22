import { createFileRoute } from "@tanstack/react-router";
import { WeddingApp } from "@/components/wedding/wedding-app";
import { listWishes, type Wish } from "@/lib/wishes";

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      const wishes = await listWishes();
      return { wishes, loadError: null as string | null };
    } catch (err) {
      console.error(err);
      return {
        wishes: [] as Wish[],
        loadError: "The wishes could not be loaded. Please try again.",
      };
    }
  },
  component: Home,
});

function Home() {
  const data = Route.useLoaderData();
  return <WeddingApp initialWishes={data.wishes} initialError={data.loadError} />;
}
