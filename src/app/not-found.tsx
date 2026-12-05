import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <p className="label">404</p>
      <h1 className="page-title">This page doesn&apos;t exist.</h1>
      <p className="lede">The site was rebuilt recently, so an old link may have brought you here.</p>
      <div className="actions">
        <Link href="/" className="text-link">Go to the home page →</Link>
      </div>
    </div>
  );
}
