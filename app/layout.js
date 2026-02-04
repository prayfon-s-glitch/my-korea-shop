import Navbar from '../components/Navbar';
import './globals.css';

export const metadata = {
  title: 'K-Beauty Shop',
  description: 'ร้านสินค้าเกาหลี',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>
        {/* ตรงนี้คือการวาง Navbar ไว้ด้านบนสุดของทุกหน้า */}
        <Navbar />
        
        {/* ตรงนี้คือพื้นที่สำหรับเนื้อหาของแต่ละหน้าที่จะเปลี่ยนไปเรื่อยๆ */}
        <main style={{ padding: '20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
          {children}
        </main>
      </body>
    </html>
  );
}