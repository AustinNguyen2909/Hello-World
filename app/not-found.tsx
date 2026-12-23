import Link from "next/link";

export default function NotFound() {
  return (
    <div className="stagger px-6 py-20 text-center">
      <h1 className="text-display">Page not found</h1>
      <p className="mt-3 text-muted">This page doesn’t exist or has moved.</p>
      <Link href="/" className="btn mt-6">Go home</Link>
    </div>
  );
}
