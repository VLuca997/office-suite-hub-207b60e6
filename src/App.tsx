import { Routes, Route } from "react-router-dom";
import { NavProvider } from "@/context/NavContext";
import AppLayout from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard";
import GenericPage from "@/pages/GenericPage";

export default function App() {
  return (
    <NavProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analytics/*" element={<GenericPage />} />
          <Route path="/projects/*" element={<GenericPage />} />
          <Route path="/users" element={<GenericPage />} />
          <Route path="/messages" element={<GenericPage />} />
          <Route path="/settings" element={<GenericPage />} />
        </Route>
      </Routes>
    </NavProvider>
  );
}
