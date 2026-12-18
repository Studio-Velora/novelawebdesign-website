import { createFileRoute, redirect } from "@tanstack/react-router";

// De nieuwe versie is nu de hoofdpagina. Oude links naar /mogelijkheden-v2 blijven werken.
export const Route = createFileRoute("/mogelijkheden-v2")({
  beforeLoad: () => {
    throw redirect({ to: "/mogelijkheden", statusCode: 301 });
  },
});
