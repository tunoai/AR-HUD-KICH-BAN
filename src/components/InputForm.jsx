import React, { useState } from 'react';
import { Cpu } from 'lucide-react';

const InputForm = ({ onGenerate }) => {
  const [formData, setFormData] = useState({
    propertyType: 'Nhà phố',
    title: '',
    area: '',
    width: '',
    length: '',
    price: '',
    address: '',
    highlights: '',
    amenities: '',
    videoStyle: 'Giao Diện Cyberpunk | Cyberpunk HUD',
    duration: '10s'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <div className="glass-panel">
      <h2 style={{ color: 'var(--cyan-glow)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Cpu size={24} /> NHẬP DỮ LIỆU
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Loại tài sản</label>
          <select name="propertyType" className="form-control" value={formData.propertyType} onChange={handleChange}>
            <option value="Đất trống">Đất trống</option>
            <option value="Nhà phố">Nhà phố</option>
            <option value="Biệt thự">Biệt thự</option>
            <option value="Căn hộ">Căn hộ</option>
            <option value="Dự án">Dự án</option>
          </select>
        </div>

        <div className="form-group">
          <label>Tiêu đề</label>
          <input type="text" name="title" className="form-control" placeholder="VD: Biệt thự nghỉ dưỡng siêu sang..." value={formData.title} onChange={handleChange} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Diện tích</label>
            <input type="text" name="area" className="form-control" placeholder="100m2" value={formData.area} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Ngang</label>
            <input type="text" name="width" className="form-control" placeholder="5m" value={formData.width} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Dài</label>
            <input type="text" name="length" className="form-control" placeholder="20m" value={formData.length} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label>Giá bán</label>
          <input type="text" name="price" className="form-control" placeholder="10 Tỷ" value={formData.price} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Địa chỉ</label>
          <input type="text" name="address" className="form-control" placeholder="Quận 1, TP.HCM" value={formData.address} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Điểm nổi bật</label>
          <textarea name="highlights" className="form-control" rows="2" placeholder="Góc 2 mặt tiền, view sông..." value={formData.highlights} onChange={handleChange}></textarea>
        </div>

        <div className="form-group">
          <label>Tiện ích xung quanh</label>
          <textarea name="amenities" className="form-control" rows="2" placeholder="Gần trường học, bệnh viện, siêu thị..." value={formData.amenities} onChange={handleChange}></textarea>
        </div>

        <div className="form-group">
          <label>Phong cách video</label>
          <select name="videoStyle" className="form-control" value={formData.videoStyle} onChange={handleChange}>
            <option value="AI Quét Bất Động Sản | AI Property Scan">AI Quét Bất Động Sản | AI Property Scan</option>
            <option value="AI Phân Tích Đầu Tư | AI Investment Analysis">AI Phân Tích Đầu Tư | AI Investment Analysis</option>
            <option value="Bản Đồ Hologram 3D | 3D Hologram Mapping">Bản Đồ Hologram 3D | 3D Hologram Mapping</option>
            <option value="Giao Diện Cyberpunk | Cyberpunk HUD">Giao Diện Cyberpunk | Cyberpunk HUD</option>
            <option value="Bất Động Sản Tương Lai | Future Real Estate">Bất Động Sản Tương Lai | Future Real Estate</option>
          </select>
        </div>

        <div className="form-group">
          <label>Thời lượng</label>
          <select name="duration" className="form-control" value={formData.duration} onChange={handleChange}>
            <option value="10s">10 giây</option>
            <option value="20s">20 giây</option>
          </select>
        </div>

        <button type="submit" className="cyber-button" style={{ marginTop: '1.5rem' }}>
          <Cpu size={20} /> INITIALIZE SEQUENCE
        </button>
      </form>
    </div>
  );
};

export default InputForm;
