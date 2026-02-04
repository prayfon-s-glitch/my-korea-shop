'use client';
import Button from '../components/Button';

export default function Home() {
  return (
    <div style={{ 
      minHeight: '80vh',
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      textAlign: 'center',
      marginTop: '-50px',
      position: 'relative', // ต้องมีอันนี้ เพื่อให้วางของซ้อนกันได้
      overflow: 'hidden'    // กันไม่ให้วงกลมล้นจอ
    }}>
      
      {/* --- ส่วนตกแต่ง (Background Blobs) --- */}
      {/* วงกลมสีส้มจางๆ ทางซ้าย */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '300px',
        height: '300px',
        background: '#e6ccb2', // สีน้ำตาลอ่อน
        borderRadius: '50%',
        filter: 'blur(80px)',   // ทำให้เบลอๆ ฟุ้งๆ
        zIndex: -1,             // ไปอยู่ข้างหลังสุด
        opacity: 0.5
      }}></div>

      {/* วงกลมสีชมพูจางๆ ทางขวา */}
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '15%',
        width: '400px',
        height: '400px',
        background: '#eddcd2', // สีชมพูตุ่นๆ
        borderRadius: '50%',
        filter: 'blur(100px)',
        zIndex: -1,
        opacity: 0.6
      }}></div>
      {/* ----------------------------------- */}

      {/* ... เนื้อหาเดิม (Copy อันเดิมมาวางตรงนี้ได้เลย) ... */}
      <p style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: '#8c8c8c', marginBottom: '20px' }}>
        Premium Korean Skincare
      </p>

      <h1 style={{ fontSize: '64px', lineHeight: '1.1', color: '#3e362e', marginBottom: '30px', maxWidth: '800px' }}>
        Discover <span style={{ fontStyle: 'italic', fontFamily: 'serif', color: '#a67c52' }}>pure</span> and <br />
        radiant beauty.
      </h1>

      <p style={{ fontSize: '16px', color: '#666', maxWidth: '600px', marginBottom: '40px' }}>
        คัดสรรสกินแคร์เกาหลีระดับพรีเมียม ด้วยส่วนผสมจากธรรมชาติ <br />
        เพื่อผิวที่เปล่งประกายและสุขภาพดีในแบบของคุณ
      </p>

      <div style={{ display: 'flex', gap: '20px' }}>
        <Button text="SHOP NOW" onClick={() => window.location.href='/products'} />
        <button style={{ background: 'white', border: '1px solid #e0e0e0', padding: '12px 30px', borderRadius: '50px', fontSize: '14px', color: '#3e362e', cursor: 'pointer', letterSpacing: '1px', fontWeight: '500' }}>
          CONTACT US
        </button>
      </div>

    </div>
  );
}