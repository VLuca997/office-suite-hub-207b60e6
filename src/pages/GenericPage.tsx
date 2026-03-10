import { useLocation } from "react-router-dom";

export default function GenericPage() {
  const location = useLocation();
  const title = location.pathname.split("/").filter(Boolean).pop() || "Pagina";

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-foreground capitalize">{title}</h1>
      <p className="text-muted-foreground mt-2">
        Contenuto della pagina "{title}". Questa sezione è in costruzione.
      </p>
      <div className="mt-8 bg-card border border-border rounded-xl p-8 text-center text-muted-foreground">
        <p className="text-lg">🚧 Sezione in sviluppo</p>
      </div>
    </div>
  );
}
