"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { BarChart3, Files, Star, Users } from "lucide-react";
import styles from "./workspace.module.css";

export function DashboardNav({ canManageTeam, canRecruit }: { canRecruit: boolean; canManageTeam: boolean }) {
  const pathname = usePathname();
  const sample = useSearchParams().get("sample") === "1" ? "?sample=1" : "";
  const analytics = pathname === "/editorial/analytics";
  const featured = pathname === "/editorial/featured";
  const network = pathname.startsWith("/editorial/network");
  const team = pathname === "/editorial/team";
  return <div className={styles.dashboardNav} style={{ flexWrap: "wrap" }}>
    <Link href={"/editorial" + sample} aria-current={!network && !analytics && !team && !featured ? "page" : undefined}><Files size={15} aria-hidden="true" />Posts</Link>
    <Link href={"/editorial/analytics" + sample} aria-current={analytics ? "page" : undefined}><BarChart3 size={15} aria-hidden="true" />Analytics</Link>
    {canManageTeam && <Link href="/editorial/featured" aria-current={featured ? "page" : undefined}><Star size={15} aria-hidden="true" />Featured</Link>}
    {canRecruit && <Link href="/editorial/network" aria-current={network ? "page" : undefined}>Network</Link>}
    {canManageTeam && <Link href="/editorial/team" aria-current={team ? "page" : undefined}><Users size={15} aria-hidden="true" />Team</Link>}
  </div>;
}
