// App.jsx or Routes.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../components/layouts/AdminLayout";
import CreateForm from "../pages/creat_assistance/CreateForm";
import CreateAssistantPage from "../pages/creat_assistance/CreateAssistantPage";
import WidgetForm from "../pages/widgetForm/WidgetForm";
import Dashboard from "../pages/dashboard/Dashboard";

function CustomRoute() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
          <Route path="create" element={<CreateAssistantPage />} />
          <Route path="widget" element={<WidgetForm />} />
           <Route path="dashboard" element={<Dashboard />} />
           <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default CustomRoute;
