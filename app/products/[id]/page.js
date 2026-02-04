import Link from 'next/link';
import Image from 'next/image';
import { products } from '../../data'; // ดึงข้อมูลชุดเดิมมาใช้

// ใน Next.js รุ่นใหม่ เราใช้ params เพื่อรับค่า id จาก URL
export default function ProductDetail({ params }) {
  // 1. หาข้อมูลสินค้าที่มี id ตรงกับ URL
  const product = products.find((p) => p.id.toString() === params.id);

  // ถ้าหาไม่เจอ (เช่นพิมพ์มั่ว /products/999)
  if (!product) {
    return <h1>ไม่พบสินค้าชิ้นนี้จ้า 😭</h1>;
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '40px' }}>
      {/* ฝั่งซ้าย: รูปใหญ่ */}
      <div>
        <Image src={product.image} alt={product.name} width={400} height={400} style={{ borderRadius: '20px', objectFit: 'cover' }} />
      </div>

      {/* ฝั่งขวา: ข้อมูล */}
      <div style={{ textAlign: 'left' }}>
        <h1 style={{ fontSize: '32px', color: '#333' }}>{product.name}</h1>
        <p style={{ fontSize: '24px', color: '#ff6b6b', fontWeight: 'bold', margin: '20px 0' }}>
          ราคา {product.price} บาท
        </p>
        <p style={{ fontSize: '18px', color: '#666', lineHeight: '1.6' }}>
          {product.description}
        </p>
        <br />
        <button style={{ padding: '15px 30px', background: '#ff6b6b', color: 'white', border: 'none', borderRadius: '30px', fontSize: '18px', cursor: 'pointer' }}>
            ซื้อเลย
        </button>
        <br /><br />
        <Link href="/products" style={{ color: '#999', textDecoration: 'none' }}>← กลับไปหน้าสินค้า</Link>
      </div>
    </div>
  );
}