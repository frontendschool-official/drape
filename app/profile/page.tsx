import Image from "next/image";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { buttonClass } from "@/components/Button";
import { getUser } from "@/lib/supabase/server";

// Per-user: render on request
export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getUser();
  return (
    <main>
      <AppHeader title="Profile" backHref="/" />
      {user ? (
        <>
          <div className="flex items-center gap-4 p-4">
            <div className="flex size-16 items-center justify-center rounded-full bg-surface">
              <Image src="/icons/profile-active.svg" alt="" width={28} height={28} />
            </div>
            <div>
              <p className="text-body font-medium">Signed in</p>
              <p className="text-small text-muted">{user.email}</p>
            </div>
          </div>
          <ul>
            {[{ href: "/orders", label: "My Orders" }].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex h-14 items-center justify-between px-4 text-body focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {l.label}
                  <span aria-hidden className="text-muted">
                    ›
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="flex flex-col gap-3 px-4 pt-8">
          <p className="pb-2 text-center text-body text-muted">
            Log in to see your orders and check out faster.
          </p>
          <Link href="/login?next=/profile" className={buttonClass()}>
            Log In
          </Link>
          <Link href="/signup?next=/profile" className={buttonClass("secondary")}>
            Create Account
          </Link>
        </div>
      )}
    </main>
  );
}
