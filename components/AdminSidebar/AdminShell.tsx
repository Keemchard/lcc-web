"use client";

import {
  FC,
  ReactNode,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import AdminSidebar from "./AdminSidebar";
import type { AdminUser } from "@/types";
import styles from "./AdminShell.module.scss";

type Props = {
  user: AdminUser;
  children: ReactNode;
};

function subscribe(callback: () => void) {
  window.addEventListener("lcc_admin_collapse_change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("lcc_admin_collapse_change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem("lcc_admin_sidebar_collapsed") === "true";
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export const AdminShell: FC<Props> = ({ user, children }) => {
  const pathname = usePathname();
  const isCollapsed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Automatically reset mobile drawer when route changes
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMobileOpen(false);
  }

  const toggleCollapse = useCallback(() => {
    try {
      const next = !getSnapshot();
      localStorage.setItem("lcc_admin_sidebar_collapsed", String(next));
      window.dispatchEvent(new Event("lcc_admin_collapse_change"));
    } catch {}
  }, []);

  const toggleMobile = useCallback(() => {
    setIsMobileOpen((prev) => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileOpen) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  return (
    <div className={styles.adminLayout}>
      {/* Mobile top header */}
      <header className={styles.mobileHeader}>
        <button
          type="button"
          className={styles.mobileMenuButton}
          onClick={toggleMobile}
          aria-label={
            isMobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMobileOpen}
        >
          <FontAwesomeIcon icon={isMobileOpen ? faXmark : faBars} />
        </button>

        <Link href="/admin" className={styles.mobileLogo} onClick={closeMobile}>
          <Image
            src="/images/lcc-logo.png"
            alt="LCC"
            width={110}
            height={33}
            priority
          />
        </Link>

        <span className={styles.mobileUserBadge}>
          {user.role.replace("_", " ")}
        </span>
      </header>

      {/* Backdrop overlay for mobile drawer */}
      <div
        className={`${styles.backdrop} ${isMobileOpen ? styles.backdropVisible : ""}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Responsive Admin Sidebar */}
      <AdminSidebar
        user={user}
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleCollapse}
        isMobileOpen={isMobileOpen}
        onCloseMobile={closeMobile}
      />

      {/* Main Content Area */}
      <main
        className={`${styles.adminContent} ${
          isCollapsed ? styles.collapsed : ""
        }`}
      >
        {children}
      </main>
    </div>
  );
};

export default AdminShell;
