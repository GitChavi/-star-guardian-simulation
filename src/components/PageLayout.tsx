import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PageLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Navbar />
    <main className="pt-16 min-h-[calc(100vh-5rem)]">{children}</main>
    <Footer />
  </>
);

export default PageLayout;
