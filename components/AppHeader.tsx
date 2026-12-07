import Image from "next/image";
import Link from "next/link";

interface AppHeaderProps {
  title: string;
  /** Where the back arrow goes. Leave out for top-level screens (Home). */
  backHref?: string;
  /** Optional 48px action on the right, e.g. search or share. */
  action?: React.ReactNode;
}

// The header used by every frame in the Figma kit: 48px slot, centred Bold 18 title, 48px slot.
export function AppHeader({ title, backHref, action }: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 pb-2 pt-4">
      <div className="flex size-12 items-center">
        {backHref && (
          <Link
            href={backHref}
            aria-label="Back"
            className="rounded-card focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Image src="/icons/back.svg" alt="" width={24} height={24} />
          </Link>
        )}
      </div>
      <h1 className="flex-1 text-center text-title font-bold">{title}</h1>
      <div className="flex size-12 items-center justify-end">{action}</div>
    </header>
  );
}

export function IconLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex size-6 items-center justify-center rounded-card focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <Image src={icon} alt="" width={20} height={20} />
    </Link>
  );
}
