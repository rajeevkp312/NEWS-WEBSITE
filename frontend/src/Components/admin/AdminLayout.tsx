import { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import Layout from '@/Components/Layout';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Layout>
      <div className="relative">
        <div className="lg:hidden mb-4">
          <Button variant="outline" size="sm" onClick={() => setSidebarOpen(true)}>
            <Menu className="mr-2 h-4 w-4" />
            Admin Menu
          </Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-6">
          <div className="hidden lg:block">
            <AdminSidebar />
          </div>
          <section className="min-h-[60vh]">
            {children}
          </section>
        </div>
        {sidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-[#fdf7eb]"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="fixed inset-y-0 left-0 z-50">
              <AdminSidebar />
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default AdminLayout;
