import type { Status } from "../data/mockData";

const cfg: Record<Status, { label: string; cls: string }> = {
  "em-andamento": { label: "Em andamento", cls: "badge-blue" },
  pendente:       { label: "Pendente",     cls: "badge-yellow" },
  concluido:      { label: "Concluído",    cls: "badge-green" },
  critico:        { label: "Crítico",      cls: "badge-red" },
};

export default function StatusBadge({ status }: { status: Status }) {
  const { label, cls } = cfg[status];
  return (
    <span className={`badge ${cls}`}>
      <span className="badge-dot" />
      {label}
    </span>
  );
}
