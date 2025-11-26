import Header from '@/Components/Header';
import FooterSection from '@/Components/FooterSection';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      <Header />
      <main className="px-6 sm:px-8 lg:px-12 py-8 animate-fadeInUp">{children}</main>
      <FooterSection />
    </div>
  );
}
