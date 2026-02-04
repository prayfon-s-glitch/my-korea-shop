'use client';
import Button from '../../components/Button';
import Image from 'next/image';
import Link from 'next/link'; // <--- 1. เพิ่ม Link
import { products } from '../data'; // <--- 2. ดึงข้อมูลมาจากไฟล์กลาง

export default function Products() {
  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>🧴 สินค้าทั้งหมด</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {products.map((item) => (
          <div key={item.id} style={{ /* ...สไตล์เดิมของคุณ... */ border: '1px solid #ffb6c1', padding: '20px', width: '250px', borderRadius: '15px', backgroundColor: '#fff' }}>
            
            {/* ...ส่วนแสดงรูปภาพเดิม... */}
            <Image src={item.image} alt={item.name} width={150} height={150} style={{ objectFit: 'cover', borderRadius: '10px' }} />
            
            <h3>{item.name}</h3>
            <p style={{ color: 'red', fontWeight: 'bold' }}>฿{item.price}</p>
            
            {/* 3. เพิ่มปุ่มกดดูรายละเอียด */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
                <Link href={`/products/${item.id}`}>
                    <button style={{ padding: '8px 15px', background: '#eee', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>
                        ดูรายละเอียด
                    </button>
                </Link>
                <Button text="ใส่ตะกร้า" onClick={() => alert(`ใส่ ${item.name} แล้ว!`)} />
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}