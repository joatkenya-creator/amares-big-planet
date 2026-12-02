import { createFileRoute, redirect } from "@tanstack/react-router";

// /partners is an alias for the partner programme page.
export const Route = createFileRoute("/partners")({
  beforeLoad: () => {
    throw redirect({ to: "/affiliate", statusCode: 301 });
  },
});
