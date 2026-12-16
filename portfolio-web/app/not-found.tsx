import Link from "next/link";

export default function NotFound() {
  return (
    <div className="p2-root">
      <main className="p2-notfound">
        <span className="p2-kicker">404 / Not found</span>
        <h1>Esta página no existe.</h1>
        <p>El portafolio ahora vive en una sola página interactiva.</p>
        <Link className="p2-btn p2-btn--primary" href="/">
          Volver al portafolio
        </Link>
      </main>
    </div>
  );
}
