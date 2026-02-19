// app/not-found.tsx
// Handles invalid ?v= values (equivalent of PHP's missing include file)

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <h2>404 — Page Not Found</h2>
      <p>The view you requested does not exist.</p>
      <Link href="/">Go to Home</Link>
    </div>
  );
}
