import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import GlobalLayout from "./GlobalLayout";

const AdminLayout = () => {
  return (
    <GlobalLayout>
      <div className="admin-layout">
        <Sidebar />
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </GlobalLayout>
  );
};

export default AdminLayout;