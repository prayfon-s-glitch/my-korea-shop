'use client';
import Button from '../../components/Button';
import Image from 'next/image';
import { products } from '../data'; // ดึงข้อมูลสินค้ามาใช้

export default function BestSellers() {
  // สมมติว่าเลือกสินค้า ID 1, 3, 5 มาเป็นสินค้าขายดี
  const topProducts = products.filter(p => [1, 3, 5].includes(p.id));

  return (
    <div style={{ padding: '60px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
      {/* หัวข้อหน้า */}
      <h1 style={{ fontSize: '36px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '10px' }}>
        Best Sellers
      </h1>
      <p style={{ color: '#8c8c8c', marginBottom: '50px', letterSpacing: '1px' }}>
        TOP 3 LOVED BY CUSTOMERS
      </p>

      {/* Grid สินค้า */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center' }}>
        {topProducts.map((item, index) => (
          <div key={item.id} style={{ width: '300px', textAlign: 'left', position: 'relative' }}>
            
            {/* รูปภาพสินค้า */}
            <div style={{ position: 'relative', marginBottom: '20px', overflow: 'hidden', borderRadius: '4px' }}>
               {/* ป้าย Rank ติดมุมรูป */}
              <div style={{ 
                position: 'absolute', top: '10px', left: '10px', 
                background: '#3e362e', color: 'white', 
                padding: '5px 15px', fontSize: '12px', zIndex: 1 
              }}>
                NO. {index + 1}
              </div>
              
              <Image 
                src={item.image} 
                alt={item.name} 
                width={300} 
                height={350} 
                style={{ objectFit: 'cover', width: '100%', height: '350px' }} 
              />
            </div>

            {/* ข้อมูลสินค้า */}
            <h3 style={{ fontSize: '18px', margin: '0 0 5px 0' }}>{item.name}</h3>
            <p style={{ fontSize: '14px', color: '#8c8c8c', marginBottom: '15px' }}>{item.description.substring(0, 50)}...</p>
            <p style={{ fontSize: '18px', fontWeight: '500', marginBottom: '20px' }}>฿{item.price}</p>
            
            <Button text="ADD TO CART" onClick={() => alert('Added!')} />
          </div>
        ))}
      </div>
    </div>
  );
}