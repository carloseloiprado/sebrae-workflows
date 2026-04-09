import {
  LayoutDashboard, MapPin, UserPlus, RefreshCw,
  PauseCircle, FileX, UserMinus, ChevronLeft, Network,
} from "lucide-react";
import type { ActivePage } from "../App";
import type { FlowType } from "../data/mockData";
import { workflows, solicitations } from "../data/mockData";

const ICONS: Record<string, React.FC<{ size?: number }>> = {
  MapPin, UserPlus, RefreshCw, PauseCircle, FileX, UserMinus,
};

interface Props {
  active: ActivePage;
  onNav: (p: ActivePage) => void;
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ active, onNav, collapsed, onToggle }: Props) {
  const pending = (id: FlowType) =>
    solicitations.filter(
      (s) => s.flowId === id && (s.status === "pendente" || s.status === "critico")
    ).length;

  return (
    <aside className={`sidebar${collapsed ? " collapsed" : ""}`}>
      <div className="sb-head">
        <div className="sb-logo"><Network size={18} /></div>
        <div className="sb-brand">
          <strong>Aqui Tem Sebrae</strong>
          <span>Gestão de Workflows</span>
        </div>
      </div>

      <nav className="sb-nav">
        <div className="sb-label">Principal</div>
        <button
          className={`nav-btn${active === "dashboard" ? " active" : ""}`}
          onClick={() => onNav("dashboard")}
          title={collapsed ? "Dashboard" : undefined}
        >
          <span className="nav-icon"><LayoutDashboard size={17} /></span>
          <span className="nav-label">Dashboard</span>
        </button>

        <div className="sb-label" style={{ marginTop: 6 }}>Fluxos de Trabalho</div>
        {workflows.map((wf) => {
          const Icon = ICONS[wf.icon] || MapPin;
          const p = pending(wf.id);
          return (
            <button
              key={wf.id}
              className={`nav-btn${active === wf.id ? " active" : ""}`}
              onClick={() => onNav(wf.id)}
              title={collapsed ? wf.name : undefined}
            >
              <span className="nav-icon"><Icon size={16} /></span>
              <span className="nav-label">{wf.name}</span>
              {p > 0 && <span className="nav-badge">{p}</span>}
            </button>
          );
        })}
      </nav>

      <div className="sb-foot">
        <button className="collapse-btn" onClick={onToggle}>
          <span className="nav-icon collapse-icon"><ChevronLeft size={17} /></span>
          <span className="nav-label">Recolher menu</span>
        </button>
      </div>
    </aside>
  );
}
