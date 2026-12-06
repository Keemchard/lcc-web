"use client";

import { FC } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faImages,
  faClock,
  faClockRotateLeft,
  faUsers,
  faRightFromBracket,
  faChartPie,
  faBoxesStacked,
  faAnglesLeft,
  faAnglesRight,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./AdminSidebar.module.scss";
import type { AdminUser } from "@/types";

type Props = {
  user: AdminUser;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
};

const navItems = [
  { label: "Dashboard", href: "/admin", icon: faGauge },
  { label: "Carousel Slides", href: "/admin/carousels", icon: faImages },
  { label: "Service Times", href: "/admin/service-times", icon: faClock },
  { label: "Finance", href: "/admin/finance", icon: faChartPie },
  { label: "Property", href: "/admin/property", icon: faBoxesStacked },
  { label: "Change History", href: "/admin/history", icon: faClockRotateLeft },
];

const AdminSidebar: FC<Props> = ({
  user,
  isCollapsed = false,
  onToggleCollapse = () => {},
  isMobileOpen = false,
  onCloseMobile = () => {},
}) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const allItems =
    user.role === "supreme_admin"
      ? [...navItems, { label: "Users", href: "/admin/users", icon: faUsers }]
      : navItems;

  return (
    <aside
      className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ""} ${
        isMobileOpen ? styles.mobileOpen : ""
      }`}
      aria-label="Admin navigation"
    >
      <div className={styles.sidebarHeader}>
        <Link
          href="/admin"
          className={styles.logoLink}
          onClick={onCloseMobile}
          title="LCC Admin"
        >
          {isCollapsed ? (
            <Image
              src="/images/lcc-logo-icon.png"
              alt="LCC"
              width={32}
              height={32}
              priority
              className={styles.collapsedLogo}
            />
          ) : (
            <Image
              src="/images/lcc-logo.png"
              alt="LCC"
              width={128}
              height={38}
              priority
              className={styles.expandedLogo}
            />
          )}
        </Link>

        <div className={styles.headerActions}>
          {/* Desktop minimize / expand button */}
          <button
            type="button"
            onClick={onToggleCollapse}
            className={styles.collapseButton}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <FontAwesomeIcon
              icon={isCollapsed ? faAnglesRight : faAnglesLeft}
            />
          </button>

          {/* Mobile drawer close button */}
          <button
            type="button"
            onClick={onCloseMobile}
            className={styles.mobileCloseButton}
            title="Close sidebar"
            aria-label="Close sidebar"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
      </div>

      <nav className={styles.nav}>
        {allItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              title={item.label}
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
            >
              <FontAwesomeIcon icon={item.icon} className={styles.navIcon} />
              <span className={styles.navLabel}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.userSection}>
        <div className={styles.userInfo} title={user.email}>
          <div className={styles.userAvatar}>
            {(user.email || "A").charAt(0).toUpperCase()}
          </div>
          <div className={styles.userDetails}>
            <p className={styles.userEmail}>{user.email}</p>
            <p className={styles.userRole}>{user.role.replace("_", " ")}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className={styles.logoutButton}
          title="Log out"
          aria-label="Log out"
        >
          <FontAwesomeIcon icon={faRightFromBracket} />
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
