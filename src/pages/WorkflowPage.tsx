import { useState } from "react";
import {
  MapPin, UserPlus, RefreshCw, PauseCircle, FileX, UserMinus,
  Plus, User, CheckCircle2, Filter, Network,
} from "lucide-react";
import type { FlowType, Solicitation, Status } from "../data/mockData";
import { workflows, solicitations as seed } from "../data/mockData";
import StatusBadge from "../components/StatusBadge";
import NewSolicitationModal from "../components/NewSolicitationModal";

const ICONS: Record<string, React.FC<{ size?: number }>> = {
  MapPin, UserPlus, RefreshCw, PauseCircle, FileX, UserMinus,
};

const SUMMARY: Array<{ status: Status; label: string; cls: string }> = [
  { status: "em-andamento", label: "Em andamento", cls: "badge-blue" },
  { status: "pendente",     label: "Pendente",     cls: "badge-yellow" },
  { status: "concluido",    label: "Concluído",    cls: "badge-green" },
  { status: "critico",      label: "Crítico",      cls: "badge-red" },
];

export default function WorkflowPage({ flowId }: { flowId: FlowType }) {
  const [sols, setSols] = useState<Solicitation[]>(seed);
  const [filter, setFilter] = useState<Status | "todos">("todos");
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState(false);

  const wf = workflows.find((w) => w.id === flowId)!;
  const Icon = ICONS[wf.icon] || MapPin;

  const visible = sols.filter(
    (s) => s.flowId === flowId && (filter === "todos" || s.status === filter)
  );

  const dots = (cur: number, total: number) =>
    Array.from({ length: Math.min(total, 8) }, (_, i) =>
      i < cur - 1 ? "done" : i === cur - 1 ? "active" : "empty"
    );

  const handleSubmit = () => {
    setSols((prev) => [
      {
        id: `SOL-${Date.now()}`,
        flowId,
        partnerName: "Nova Solicitação",
        regional: "Regional Triângulo Norte",
        openDate: new Date().toISOString().split("T")[0],
        currentStep: 1,
        status: "em-andamento",
        reason: "Criada via formulário",
      },
      ...prev,
    ]);
    setToast(true);
    setTimeout(() => setToast(false), 3100);
  };

  return (
    <>
      <div className="page-head">
        <div className="page-head-left">
          <div className="breadcrumb">
            <Network size={12} /><span>Rede Aqui Tem Sebrae</span>
            <span className="sep">/</span><span>Fluxos de Trabalho</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: "var(--blue-light)", color: "var(--blue)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Icon size={17} />
            </div>
            <div>
              <h2>{wf.name}</h2>
              <p>{wf.description}</p>
            </div>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setModal(true)}>
          <Plus size={14} /> Nova Solicitação
        </button>
      </div>

      <div className="wf-content">
        <div className="wf-layout">

          {/* Steps */}
          <div className="steps-panel">
            <div className="card">
              <div className="card-head">
                <span className="card-title">Etapas do Processo</span>
                <span className="badge badge-blue" style={{ fontSize: 11 }}>
                  {wf.steps.length} etapas
                </span>
              </div>
              {wf.steps.map((step) => (
                <div key={step.number} className="step-row">
                  <div className="step-num">{step.number}</div>
                  <div className="step-body">
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                    <span className="step-resp"><User size={10} />{step.responsible}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solicitations */}
          <div className="sol-panel">
            <div className="card">
              <div className="card-head">
                <span className="card-title">Solicitações em Andamento</span>
                <div className="filter-bar">
                  <Filter size={12} style={{ color: "var(--text-3)" }} />
                  <select className="filter-select" value={filter}
                    onChange={(e) => setFilter(e.target.value as Status | "todos")}>
                    <option value="todos">Todos os status</option>
                    <option value="em-andamento">Em andamento</option>
                    <option value="pendente">Pendente</option>
                    <option value="concluido">Concluído</option>
                    <option value="critico">Crítico</option>
                  </select>
                </div>
              </div>

              {visible.length === 0 ? (
                <div className="empty">
                  <CheckCircle2 size={34} />
                  <p>Nenhuma solicitação encontrada para este filtro.</p>
                </div>
              ) : (
                <div className="tbl-wrap">
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th>Ponto Parceiro</th>
                        <th>Abertura</th>
                        <th>Progresso</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visible.map((s) => (
                        <tr key={s.id}>
                          <td>
                            <div className="p-name">{s.partnerName}</div>
                            <div className="p-reg">{s.regional}</div>
                            {s.reason && <div className="p-reason">{s.reason}</div>}
                          </td>
                          <td className="muted">
                            {new Date(s.openDate).toLocaleDateString("pt-BR")}
                          </td>
                          <td>
                            <div className="prog">
                              <div className="prog-dots">
                                {dots(s.currentStep, wf.steps.length).map((d, i) => (
                                  <div key={i} className={`dot${d === "active" ? " active" : d === "done" ? " done" : ""}`} />
                                ))}
                              </div>
                              <span className="prog-lbl">{s.currentStep}/{wf.steps.length}</span>
                              <span className="prog-step">
                                {wf.steps[s.currentStep - 1]?.title}
                              </span>
                            </div>
                          </td>
                          <td><StatusBadge status={s.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Summary cards */}
            <div className="summary-grid">
              {SUMMARY.map(({ status, label, cls }) => {
                const count = sols.filter((s) => s.flowId === flowId && s.status === status).length;
                return (
                  <div
                    key={status}
                    className={`sum-card${filter === status ? " sel" : ""}`}
                    onClick={() => setFilter(filter === status ? "todos" : status)}
                  >
                    <div className="sum-val">{count}</div>
                    <span className={`badge ${cls}`} style={{ fontSize: 11 }}>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {modal && (
        <NewSolicitationModal
          workflow={wf}
          onClose={() => setModal(false)}
          onSubmit={handleSubmit}
        />
      )}

      {toast && (
        <div className="toast">
          <CheckCircle2 size={15} style={{ color: "#4ade80" }} />
          Solicitação aberta com sucesso!
        </div>
      )}
    </>
  );
}
