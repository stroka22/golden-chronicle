import { connection } from "next/server";

export async function SiteFooter() {
  await connection();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-[var(--gc-line)]">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center sm:px-8">
        <p className="text-sm text-[var(--gc-brown-soft)]">
          © {year} Golden Chronicle. For extraordinary companions.
        </p>
        <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
          A heritage registry and publishing house. Not a social feed.
        </p>
      </div>
    </footer>
  );
}
