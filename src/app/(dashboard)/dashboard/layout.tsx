import SideBar from "@/features/dashboard/layout/SideBar";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <SideBar />
      <main className="ml-64 flex-1 min-h-screen  p-10">{children}</main>
    </div>
  );
}
