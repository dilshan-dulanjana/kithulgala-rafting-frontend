import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap py-24">
      <h1>This page is not here</h1>
      <p className="mt-5 text-lg">The link may be old, or the trip may no longer run.</p>
      <Link href="/#packages" className="btn btn-main mt-8">
        See our packages
      </Link>
    </main>
  );
}
