import { Header } from "./header";
import { Footer } from "./footer";

interface LayoutProps {
  children: React.ReactNode;
  footer?: boolean;
}

const RootLayout = ({ children, footer = true }: LayoutProps) => {
  return (
    <>
      <Header />
      <div className="bg-pattern fixed -z-10 h-svh w-svw" />
      <main className="min-h-svh">{children}</main>
      {footer && <Footer />}
    </>
  );
};

export default RootLayout;
