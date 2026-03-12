import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BottomNav from '../ui/BottomNav';
import CustomCursor from '../ui/CustomCursor';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main style={{ paddingTop: '72px' }}>
        {children}
      </main>
      <Footer />
      <BottomNav />
    </>
  );
};

export default Layout;
