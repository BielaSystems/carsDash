import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ChatBubble from '@/components/shared/ChatBubble';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 font-sans">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
      <Footer />
      <ChatBubble />
    </div>
  );
}
