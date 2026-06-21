import { ChevronDown, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { merchantNavigation } from "../app/navigation";
import { SUPPORT_INDUSTRIES } from "../domain/productScope";
import { apiClient } from "../services/api";
import type { MerchantProfile } from "../services/api/types";

const DEFAULT_PROFILE: MerchantProfile = {
  storeName: "未命名小店",
  industryId: "coffee"
};

const PROFILE_UPDATED_EVENT = "merchant-profile-updated";

export function MerchantShell() {
  const [profile, setProfile] = useState<MerchantProfile>(DEFAULT_PROFILE);
  const [isStoreMenuOpen, setIsStoreMenuOpen] = useState(false);
  const industryName =
    SUPPORT_INDUSTRIES.find((industry) => industry.id === profile.industryId)?.name ?? "咖啡店";

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        const savedProfile = await apiClient.getMerchantProfile();
        if (isMounted && savedProfile) {
          setProfile(savedProfile);
        }
      } catch {
        if (isMounted) {
          setProfile(DEFAULT_PROFILE);
        }
      }
    }

    function handleProfileUpdated(event: Event) {
      const nextProfile = (event as CustomEvent<MerchantProfile>).detail;
      if (nextProfile) {
        setProfile(nextProfile);
      }
    }

    void loadProfile();
    window.addEventListener(PROFILE_UPDATED_EVENT, handleProfileUpdated);

    return () => {
      isMounted = false;
      window.removeEventListener(PROFILE_UPDATED_EVENT, handleProfileUpdated);
    };
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">本</div>
          <div>
            <strong>本地小店内容助手</strong>
            <span>图文生成工作台</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="商家端导航">
          {merchantNavigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.path} to={item.path} end={item.path === "/"}>
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <NavLink to="/admin" className="admin-jump">
          <ShieldCheck size={18} />
          管理入口
        </NavLink>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="store-switcher">
            <span className="topbar-kicker">当前店铺</span>
            <button
              aria-expanded={isStoreMenuOpen}
              aria-haspopup="menu"
              className="industry-pill"
              type="button"
              onClick={() => setIsStoreMenuOpen((value) => !value)}
            >
              {industryName} · {profile.storeName}
              <ChevronDown size={16} />
            </button>
            {isStoreMenuOpen ? (
              <div className="store-menu" role="menu">
                <Link role="menuitem" to="/profile" onClick={() => setIsStoreMenuOpen(false)}>
                  设置
                </Link>
                <Link role="menuitem" to="/profile" onClick={() => setIsStoreMenuOpen(false)}>
                  切换店铺
                </Link>
              </div>
            ) : null}
          </div>
          <div className="topbar-note">写文案先看文字；做图时再使用图片功能</div>
        </header>

        <main className="page-frame">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
