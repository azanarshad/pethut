
const ALLOWED_ACTIONS = ["add-review", "add-question", "add-to-cart",];

export function redirectToLogin(router, action) {
  if (typeof window === "undefined") return;

  if (!ALLOWED_ACTIONS.includes(action)) {
    console.error("Invalid authentication redirect action:", action);
    return;
  }

  // Current page ka complete URL preserve karo
  const currentPage =
    window.location.pathname +
    window.location.search +
    window.location.hash;

  // Registration page ke liye URL prepare karo
  const params = new URLSearchParams();

  params.set("next", currentPage);
  params.set("action", action);

  router.push(`/register?${params.toString()}`);
}
