import { useState } from "react";
import { X, Upload, CheckCircle } from "lucide-react";
import { REGIONAIS } from "../data/mockData";
import type { WorkflowWithSteps } from "../data/mockData";

interface Props {
  workflow: WorkflowWithSteps;
  onClose: () => void;
  onSubmit: () => void;
}

export default function NewSolicitationModal({ workflow, onClose, onSubmit }: Props) {
  const [form, setForm] = useState({ partner: "", regional: "", reason: "", file: null as File | null });
  const [done, setDone] = useState(false);

  const set = (k: keyof typeof form, v: string | File | null) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.partner || !form.regional) return;
    setDone(true);
    setTimeout(() => { onSubmit(); onClose(); }, 1400);
  };

  if (done) {
    return (
      <div className="overlay" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-success">
            <CheckCircle size={52} />
            <h3>Solicitação aberta!</h3>
            <p>Registrada com sucesso e encaminhada para processamento.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>Nova Solicitação</h3>
            <p>{workflow.name}</p>
          </div>
          <button className="modal-x" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="modal-body">
          <div className="field">
            <label>Ponto Parceiro <span>*</span></label>
            <input className="inp" placeholder="Ex: Prefeitura de Uberlândia, CDL Montes Claros…"
              value={form.partner} onChange={(e) => set("partner", e.target.value)} />
          </div>

          <div className="field">
            <label>Regional Responsável <span>*</span></label>
            <select className="sel" value={form.regional} onChange={(e) => set("regional", e.target.value)}>
              <option value="">Selecione a regional…</option>
              {REGIONAIS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="field">
            <label>Motivo / Observações</label>
            <textarea className="txta" rows={4}
              placeholder="Descreva o motivo da solicitação e informações relevantes…"
              value={form.reason} onChange={(e) => set("reason", e.target.value)} />
          </div>

          <div className="field">
            <label>Documentos</label>
            <div className="upload-zone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); set("file", e.dataTransfer.files[0] ?? null); }}
              onClick={() => document.getElementById("__file")?.click()}
            >
              <input id="__file" type="file" style={{ display: "none" }}
                onChange={(e) => set("file", e.target.files?.[0] ?? null)} />
              <Upload size={22} style={{ margin: "0 auto 8px", display: "block", color: "var(--text-3)" }} />
              {form.file
                ? <p><strong>{form.file.name}</strong></p>
                : <p><strong>Clique para enviar</strong> ou arraste aqui<small>PDF, DOCX, JPG, PNG até 10 MB</small></p>
              }
            </div>
          </div>
        </div>

        <div className="modal-foot">
          <button className="btn btn-secondary" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={handleSubmit}
            disabled={!form.partner || !form.regional}>
            Abrir Solicitação
          </button>
        </div>
      </div>
    </div>
  );
}
