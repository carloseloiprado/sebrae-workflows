import {
  Network, TrendingUp, Users, AlertTriangle,
  MapPin, UserPlus, RefreshCw, PauseCircle, FileX, UserMinus,
  ArrowRight, Clock,
} from "lucide-react";
import type { ActivePage } from "../App";
import type { FlowType } from "../data/mockData";
import { dashboardStats, workflows, solicitations } from "../data/mockData";
import StatusBadge from "../components/StatusBadge";

const ICONS: Record<string, React.FC<{ size?: number }>> = {
  MapPin, UserPlus, RefreshCw, PauseCircle, FileX, UserMinus,
};

const ACTIVITY = [
  { id: 1, color: "#16a34a", title: "Novo ponto ativado",      detail: "CDL Patos de Minas — Etapa 8 concluída",          time: "há 2h" },
  { id: 2, color: "#dc2626", title: "Solicitação crítica",     detail: "ACIB Betim — Prazo de resposta excedido",           time: "há 3h" },
  { id: 3, color: "#0054a6", title: "Nova solicitação",        detail: "Prefeitura de Araguari — Novo Ponto da Rede",      time: "há 5h" },
  { id: 4, color: "#d97706", title: "Documentação pendente",   detail: "CDL Montes Claros — Aguardando envio",              time: "há 1d" },
  { id: 5, color: "#0054a6", title: "Agente cadastrado",       detail: "ACIL Lavras — Capacitação concluída",               time: "há 1d" },
];

export default function Dashboard({ onNav }: { onNav: (p: ActivePage) => void }) {
  const openCount = (id: FlowType) =>
    solicitations.filter((s) => s.flowId === id && s.status !== "concluido").length;

  const criticals = solicitations.filter((s) => s.status === "critico").length;

  const recent = [...solicitations]
    .sort((a, b) => new Date(b.openDate).getTime() - new Date(a.openDate).getTime())
    .slice(0, 5);

  return (
    <>
      <div className="page-head">
        <div className="page-head-left">
          <div className="breadcrumb">
            <Network size={12} /><span>Rede Aqui Tem Sebrae</span>
          </div>
          <h2>Dashboard</h2>
          <p>Visão geral dos fluxos de trabalho da rede</p>
        </div>
        <span className="muted" style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Clock size={13} /> Atualizado agora
        </span>
      </div>

      <div className="dash-content">
        {/* Stats */}
        <div className="stats-grid">
          {[
            { icon: <Network size={19} />, val: dashboardStats.totalActivePontos,  lbl: "Pontos Ativos",          color: "blue"   },
            { icon: <TrendingUp size={19}/>, val: dashboardStats.adesoesPendentes,  lbl: "Adesões em Andamento",   color: "green"  },
            { icon: <Users size={19} />,    val: dashboardStats.agentesAtivos,      lbl: "Agentes Cadastrados",    color: "yellow" },
            { icon: <AlertTriangle size={19}/>, val: dashboardStats.rescisoesPendentes, lbl: "Rescisões em Processo", color: "red" },
          ].map((s) => (
            <div key={s.lbl} className="stat-card">
              <div className={`stat-icon ${s.color}`}>{s.icon}</div>
              <div className="stat-val">{s.val}</div>
              <div className="stat-lbl">{s.lbl}</div>
              <div className={`stat-stripe ${s.color}`} />
            </div>
          ))}
        </div>

        {/* Alert */}
        {criticals > 0 && (
          <div className="alert-bar">
            <AlertTriangle size={15} style={{ flexShrink: 0 }} />
            <span>
              <strong>{criticals} solicitação{criticals > 1 ? "ões" : ""} crítica{criticals > 1 ? "s" : ""}</strong>{" "}
              aguardando atenção imediata.
            </span>
          </div>
        )}

        {/* Flows */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <span style={{ fontFamily: "Sora,sans-serif", fontSize: 15, fontWeight: 600 }}>Fluxos de Trabalho</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div className="flows-grid">
          {workflows.map((wf) => {
            const Icon = ICONS[wf.icon] || MapPin;
            return (
              <div key={wf.id} className="flow-card" onClick={() => onNav(wf.id)}>
                <div className="flow-icon"><Icon size={18} /></div>
                <h3>{wf.name}</h3>
                <p>{wf.description}</p>
                <div className="flow-foot">
                  <span className="flow-count"><strong>{openCount(wf.id)}</strong> em aberto</span>
                  <span className="flow-link">Ver fluxo <ArrowRight size={11} /></span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom */}
        <div className="bottom-grid">
          <div className="card">
            <div className="card-head">
              <span className="card-title">Solicitações Recentes</span>
              <span className="muted">últimas 5</span>
            </div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Ponto Parceiro</th>
                    <th>Fluxo</th>
                    <th>Abertura</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((s) => {
                    const wf = workflows.find((w) => w.id === s.flowId);
                    return (
                      <tr key={s.id}>
                        <td>
                          <div className="p-name">{s.partnerName}</div>
                          <div className="p-reg">{s.regional}</div>
                        </td>
                        <td style={{ color: "var(--text-2)", fontSize: 12 }}>{wf?.name}</td>
                        <td className="muted">{new Date(s.openDate).toLocaleDateString("pt-BR")}</td>
                        <td><StatusBadge status={s.status} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <span className="card-title">Atividade Recente</span>
            </div>
            <div className="card-body" style={{ padding: "0 22px" }}>
              {ACTIVITY.map((a) => (
                <div key={a.id} className="activity-item">
                  <div className="activity-dot" style={{ background: a.color }} />
                  <div className="activity-body">
                    <strong>{a.title}</strong>
                    <p>{a.detail}</p>
                  </div>
                  <span className="activity-time">{a.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
