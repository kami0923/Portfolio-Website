import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingBlock: "3rem" }}>
      <h1>This page is not here</h1>
      <p className="soft" style={{ margin: "0.75rem 0 1.25rem" }}>
        The address may have changed when the portfolio was rebuilt.
      </p>
      <Link href="/work" className="button solid">See all projects</Link>
    </div>
  );
}
