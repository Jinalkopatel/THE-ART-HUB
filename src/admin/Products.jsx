// import AdminSidebar from "./AdminSidebar";

import AdminSidebarItem from "./components/AdminsidebarItem";

export default function Products() {

  return (

    <div className="flex min-h-screen bg-[#faf7f2]">

      <AdminSidebarItem />

      <main className="flex-1 min-w-0 p-8">

        <h1>Products Management</h1>

      </main>

    </div>

  );
}