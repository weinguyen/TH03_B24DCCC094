import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProducts, useProductActions } from '../context/ProductContext';
import './ChiTietSanPham.css';

const ChiTietSanPham: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { state } = useProducts();
    const { xoaSanPham } = useProductActions();
    
    const [hienThiXacNhanXoa, setHienThiXacNhanXoa] = useState(false);

    const sanPham = state.sanPhams.find(sp => sp.id === Number(id));

    if (!sanPham) {
        return (
            <div className="trang-chi-tiet">
                <div className="thong-bao-khong-tim-thay">
                    <div className="icon-loi">❌</div>
                    <h2>Không tìm thấy sản phẩm</h2>
                    <p>Sản phẩm có ID {id} không tồn tại trong hệ thống.</p>
                    <Link to="/" className="nut-quay-lai-chu-yeu">
                        ← Quay lại danh sách
                    </Link>
                </div>
            </div>
        );
    }

    const xuLyXoa = () => {
        xoaSanPham(sanPham.id);
        navigate('/');
    };

    const dinhDangGia = (gia: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(gia);
    };

    return (
        <div className="trang-chi-tiet">
            <div className="thanh-dieu-huong">
                <Link to="/" className="nut-quay-lai">
                    ← Quay lại danh sách
                </Link>
                <div className="nhom-nut-hanh-dong">
                    <Link to={`/edit/${sanPham.id}`} className="nut-sua">
                        ✏️ Sửa
                    </Link>
                    <button 
                        onClick={() => setHienThiXacNhanXoa(true)}
                        className="nut-xoa"
                    >
                        🗑️ Xóa
                    </button>
                </div>
            </div>

            <div className="noi-dung-chi-tiet">
                <div className="phan-tren">
                    <div className="thong-tin-chinh">
                        <div className="nhan-danh-muc">{sanPham.danhMuc}</div>
                        <h1 className="ten-san-pham">{sanPham.ten}</h1>
                        <div className="gia-san-pham">{dinhDangGia(sanPham.gia)}</div>
                    </div>
                </div>

                <div className="chi-tiet-grid">
                    <div className="the-thong-tin">
                        <h3 className="tieu-de-the">📦 Số lượng trong kho</h3>
                        <p className="gia-tri-the">
                            {sanPham.soLuong} sản phẩm
                            {sanPham.soLuong < 10 && (
                                <span className="canh-bao-ton-kho"> (Sắp hết hàng)</span>
                            )}
                        </p>
                    </div>

                    <div className="the-thong-tin">
                        <h3 className="tieu-de-the">🔖 Danh mục</h3>
                        <p className="gia-tri-the">{sanPham.danhMuc}</p>
                    </div>

                    <div className="the-thong-tin">
                        <h3 className="tieu-de-the">💰 Đơn giá</h3>
                        <p className="gia-tri-the">{dinhDangGia(sanPham.gia)}</p>
                    </div>

                    <div className="the-thong-tin">
                        <h3 className="tieu-de-the">💎 Tổng giá trị kho</h3>
                        <p className="gia-tri-the">
                            {dinhDangGia(sanPham.gia * sanPham.soLuong)}
                        </p>
                    </div>
                </div>

                <div className="phan-mo-ta">
                    <h3 className="tieu-de-mo-ta">📝 Mô tả sản phẩm</h3>
                    <p className="noi-dung-mo-ta">{sanPham.moTa}</p>
                </div>
            </div>

            {hienThiXacNhanXoa && (
                <div className="lop-phu-hop-thoai" onClick={() => setHienThiXacNhanXoa(false)}>
                    <div className="hop-thoai" onClick={(e) => e.stopPropagation()}>
                        <h3 className="tieu-de-hop-thoai">⚠️ Xác nhận xóa</h3>
                        <p className="noi-dung-hop-thoai">
                            Bạn có chắc chắn muốn xóa sản phẩm <strong>"{sanPham.ten}"</strong>?
                            <br />
                            Hành động này không thể hoàn tác.
                        </p>
                        <div className="nhom-nut-hop-thoai">
                            <button 
                                onClick={() => setHienThiXacNhanXoa(false)}
                                className="nut-huy"
                            >
                                Hủy
                            </button>
                            <button 
                                onClick={xuLyXoa}
                                className="nut-xac-nhan-xoa"
                            >
                                Xóa
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChiTietSanPham;
