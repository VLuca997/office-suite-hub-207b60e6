import { BarChart3, Users, FolderKanban, MessageSquare, TrendingUp } from "lucide-react";

const stats = [
  { label: "Visite Totali", value: "12,847", change: "+14%", icon: TrendingUp, color: "text-emerald-500" },
  { label: "Utenti Attivi", value: "3,429", change: "+8%", icon: Users, color: "text-blue-500" },
  { label: "Progetti", value: "48", change: "+3", icon: FolderKanban, color: "text-violet-500" },
  { label: "Messaggi", value: "1,204", change: "+21%", icon: MessageSquare, color: "text-amber-500" },
];

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Panoramica generale del tuo spazio di lavoro</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-card border border-border rounded-xl p-5 flex items-start gap-4 hover:shadow-md transition-shadow"
          >
            <div className={`p-2.5 rounded-lg bg-accent ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-emerald-500 mt-1">{s.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Attività Recenti</h2>
          <div className="space-y-3">
            {["Nuovo progetto creato", "Report analytics generato", "3 nuovi utenti registrati", "Deploy completato"].map((a, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-foreground">{a}</span>
                <span className="text-xs text-muted-foreground ml-auto">{i + 1}h fa</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {["Nuovo Progetto", "Invita Utente", "Genera Report", "Impostazioni"].map((label) => (
              <button
                key={label}
                className="bg-accent hover:bg-accent/80 text-accent-foreground rounded-lg py-3 px-4 text-sm font-medium transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
