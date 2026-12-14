import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";

export default function PublicLayout({ children }) {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        {children}
      </main>

      <Footer />
    </>
  );
}
