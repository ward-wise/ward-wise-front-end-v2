import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Map | Ward Wise" },
      {
        name: "description",
        content: "View metrics on a map of Chicago.",
      },
    ],
  }),
  component: MapPage,
});

function MapPage() {
  return <main>stub</main>;
}
