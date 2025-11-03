import React from 'react';
import { Link } from 'react-router-dom';
import { SanPham } from '../types/SanPham';
import './TheSanPham.css';

interface TheSanPhamProps {
  sanPham: SanPham;
  xuLyXoa: (id: number) => void;
}

const TheSanPham: React.FC<TheSanPhamProps> = ({ sanPham, xuLyXoa }) => {
  const xuLyXoaSanPham = () => {
    if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${sanPham.ten}"?`)) {
      xuLyXoa(sanPham.id);
    }
  };

  const dinhDangGia = (gia: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(gia);
  };

  return (
    <div className="the-san-pham">
      <div className="the-san-pham-image">
        <img src={sanPham.imageUrl} alt={sanPham.ten} />
        <div className="danh-muc-overlay">{sanPham.danhMuc}</div>
      </div>
      
      <div className="the-san-pham-noi-dung">
        <h3 className="ten-san-pham">{sanPham.ten}</h3>
        
        <div className="thong-tin-hang">
          <span className="gia-san-pham">{dinhDangGia(sanPham.gia)}</span>
          <span className="so-luong-badge">{sanPham.soLuong} sản phẩm</span>
        </div>
        
        <p className="mo-ta-san-pham">
          {sanPham.moTa.substring(0, 75)}...
        </p>
      </div>
      
      <div className="the-san-pham-hanh-dong">
        <Link to={`/products/${sanPham.id}`} className="nut-hanh-dong nut-xem">
          Chi tiết
        </Link>
        <Link to={`/edit/${sanPham.id}`} className="nut-hanh-dong nut-sua">
          Sửa
        </Link>
        <button onClick={xuLyXoaSanPham} className="nut-hanh-dong nut-xoa-sp">
          Xóa
        </button>
      </div>
    </div>
  );
};

export default TheSanPham;
