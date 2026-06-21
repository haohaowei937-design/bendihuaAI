import { ArrowLeft } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { adminNavigation } from "../app/navigation";

export function AdminShell() {
  return (
    <div className="app-shell admin-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark admin">管</div>
          <div>
            <strong>运营后台</strong>
            <span>模板、案例、审核</span>
          </div>
        </div>

        <NavLink to="/" className="admin-jump">
          <ArrowLeft size={18} />
          回到商家端
        </NavLink>

        <nav className="nav-list" aria-label="管理员导航">
          {adminNavigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={`${item.path}-${item.label}`} to={item.path} end={item.path === "/admin"}>
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div>
            <span className="topbar-kicker">管理员</span>
            <h1>运营配置中心</h1>
          </div>
          <div className="topbar-note">后续对接账号、数据库、模型供应商</div>
        </header>
        <main className="page-frame">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
