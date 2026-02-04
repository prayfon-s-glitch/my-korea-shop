'use client';
import Button from '../../components/Button';
import Image from 'next/image';

export default function Cart() {
  return (
    <div style={{ padding: '60px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '40px', textAlign: 'center', letterSpacing: '1px' }}>
        MY CART
      </h1>

      {/* จำลองรายการในตะกร้า (Mock Up) */}
      <div style={{ borderTop: '1px solid #eee', borderBottom: '1px solid #eee', padding: '30px 0' }}>
        
        {/* สินค้าชิ้นที่ 1 */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
           {/* รูปเล็กๆ */}
          <div style={{ width: '80px', height: '80px', position: 'relative', marginRight: '20px' }}>
             <Image src="/1.jpg" fill style={{ objectFit: 'cover' }} alt="product" />
          </div>
          
          {/* ชื่อและราคา */}
          <div style={{ flexGrow: 1 }}>
            <h4 style={{ margin: '0', fontSize: '16px' }}>เซรั่มหน้าใส Korea</h4>
            <p style={{ margin: '5px 0 0 0', color: '#8c8c8c', fontSize: '14px' }}>x 1</p>
          </div>
          <div style={{ fontWeight: '600' }}>฿590</div>
        </div>

        {/* สินค้าชิ้นที่ 2 */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: '80px', height: '80px', position: 'relative', marginRight: '20px' }}>
             <Image src="/2.jpg" fill style={{ objectFit: 'cover' }} alt="product" />
          </div>
          <div style={{ flexGrow: 1 }}>
            <h4 style={{ margin: '0', fontSize: '16px' }}>ลิปทินท์ฉ่ำวาว</h4>
            <p style={{ margin: '5px 0 0 0', color: '#8c8c8c', fontSize: '14px' }}>x 2</p>
          </div>
          <div style={{ fontWeight: '600' }}>฿580</div>
        </div>
      </div>

      {/* สรุปยอดเงิน */}
      <div style={{ marginTop: '30px', textAlign: 'right' }}>
        <p style={{ fontSize: '14px', color: '#8c8c8c' }}>Subtotal</p>
        <h2 style={{ fontSize: '24px', margin: '10px 0 30px 0' }}>฿1,170</h2>
        <Button text="CHECKOUT" onClick={() => alert('จ่ายเงินจ้า')} />
      </div>
    </div>
  );
}