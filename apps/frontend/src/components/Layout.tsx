import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div className="flex h-screen bg-neutral-background-2-rest">
      <Sidebar />
      <main className="flex min-h-0 flex-1 flex-col pb-2 pr-2 pt-2">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-stroke-2-rest bg-neutral-background-1-rest">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
