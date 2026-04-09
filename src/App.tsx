import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import WorkflowPage from "./pages/WorkflowPage";
import type { FlowType } from "./data/mockData";
import "./App.css";

export type ActivePage = "dashboard" | FlowType;

export default function App() {
  const [page, setPage] = useState<ActivePage>("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="app">
      <Sidebar
        active={page}
        onNav={setPage}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      <main className={`main${collapsed ? " expanded" : ""}`}>
        {page === "dashboard" ? (
          <Dashboard onNav={setPage} />
        ) : (
          <WorkflowPage flowId={page} />
        )}
      </main>
    </div>
  );
}
