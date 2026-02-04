'use client';
import Button from '../../components/Button';

export default function Contact() {
  // สไตล์สำหรับช่องกรอกข้อมูล (Input Style)
  const inputStyle = {
    width: '100%',
    padding: '15px 0',
    border: 'none',
    borderBottom: '1px solid #e0e0e0', // ขีดเส้นล่างอย่างเดียว
    outline: 'none',
    marginBottom: '30px',
    fontSize: '16px',
    fontFamily: 'inherit',
    color: '#333'
  };

  return (
    <div style={{ padding: '60px 20px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '10px', letterSpacing: '1px' }}>GET IN TOUCH</h1>
      <p style={{ color: '#8c8c8c', marginBottom: '50px' }}>
        We'd love to hear from you.
      </p>

      {/* ฟอร์มกรอกข้อมูล */}
      <form style={{ textAlign: 'left' }}>
        <div style={{ marginBottom: '10px' }}>
            <label style={{ fontSize: '12px', color: '#8c8c8c', textTransform: 'uppercase', letterSpacing: '1px' }}>Name</label>
            <input type="text" placeholder="Your name" style={inputStyle} />
        </div>

        <div style={{ marginBottom: '10px' }}>
            <label style={{ fontSize: '12px', color: '#8c8c8c', textTransform: 'uppercase', letterSpacing: '1px' }}>Email</label>
            <input type="email" placeholder="Your email address" style={inputStyle} />
        </div>

        <div style={{ marginBottom: '10px' }}>
            <label style={{ fontSize: '12px', color: '#8c8c8c', textTransform: 'uppercase', letterSpacing: '1px' }}>Message</label>
            <textarea rows="4" placeholder="How can we help?" style={{...inputStyle, resize: 'none'}}></textarea>
        </div>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <Button text="SEND MESSAGE" onClick={(e) => { e.preventDefault(); alert('ส่งข้อความแล้ว!'); }} />
        </div>
      </form>

      {/* ข้อมูลติดต่อเพิ่มเติม */}
      <div style={{ marginTop: '60px', borderTop: '1px solid #eee', paddingTop: '40px', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <h4 style={{ margin: '0 0 10px 0' }}>EMAIL</h4>
            <p style={{ fontSize: '14px', color: '#8c8c8c' }}>hello@kbeauty.com</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 10px 0' }}>LINE</h4>
            <p style={{ fontSize: '14px', color: '#8c8c8c' }}>@kbeauty.shop</p>
          </div>
      </div>
    </div>
  );
}