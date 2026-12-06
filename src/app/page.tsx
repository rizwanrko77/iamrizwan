import Link from "next/link";

export default function Home() {
  return (
    <div className="page home">
      <h1 className="display">
        <span className="home__line">I like <span className="home__mark">being</span> near people</span>{" "}
        <span className="home__line">
          building something <em>real.</em>
        </span>
      </h1>
      <div className="actions">
        <Link href="/services" className="text-link text-link--accent">
          How I help early-stage startups →
        </Link>
      </div>
    </div>
  );
}
