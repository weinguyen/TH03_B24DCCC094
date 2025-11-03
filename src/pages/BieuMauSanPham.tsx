import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProducts, useProductActions } from '../context/ProductContext';
import { DanhMuc, SanPham } from '../types/SanPham';
import './BieuMauSanPham.css';

const cacDanhMuc: DanhMuc[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const BieuMauSanPham: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { state } = useProducts();
    const { themSanPham, capNhatSanPham } = useProductActions();
    
    const chinhSua = Boolean(id);
    const sanPhamHienTai = chinhSua ? state.sanPhams.find(sp => sp.id === Number(id)) : null;

    const [ten, setTen] = useState('');
    const [danhMuc, setDanhMuc] = useState<DanhMuc>('Điện tử');
    const [gia, setGia] = useState('');
    const [soLuong, setSoLuong] = useState('');
    const [moTa, setMoTa] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [loi, setLoi] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        if (sanPhamHienTai) {
            setTen(sanPhamHienTai.ten);
            setDanhMuc(sanPhamHienTai.danhMuc);
            setGia(sanPhamHienTai.gia.toString());
            setSoLuong(sanPhamHienTai.soLuong.toString());
            setMoTa(sanPhamHienTai.moTa);
            setImageUrl(sanPhamHienTai.imageUrl);
        }
    }, [sanPhamHienTai]);

    const kiemTraHopLe = (): boolean => {
        const loiMoi: { [key: string]: string } = {};

        // Kiểm tra tên
        if (!ten.trim()) {
            loiMoi.ten = 'Tên sản phẩm không được để trống';
        } else if (ten.trim().length < 3) {
            loiMoi.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
        }

        // Kiểm tra giá
        const giaSo = Number(gia);
        if (!gia || isNaN(giaSo)) {
            loiMoi.gia = 'Giá phải là một số';
        } else if (giaSo <= 0) {
            loiMoi.gia = 'Giá phải lớn hơn 0';
        }

        // Kiểm tra số lượng
        const soLuongSo = Number(soLuong);
        if (!soLuong || isNaN(soLuongSo)) {
            loiMoi.soLuong = 'Số lượng phải là một số';
        } else if (soLuongSo < 0) {
            loiMoi.soLuong = 'Số lượng không được âm';
        } else if (!Number.isInteger(soLuongSo)) {
            loiMoi.soLuong = 'Số lượng phải là số nguyên';
        }

        // Kiểm tra mô tả
        if (!moTa.trim()) {
            loiMoi.moTa = 'Mô tả không được để trống';
        }

        // Kiểm tra imageUrl
        if (!imageUrl.trim()) {
            loiMoi.imageUrl = 'URL hình ảnh không được để trống';
        } else if (!imageUrl.match(/^https?:\/\/.+/)) {
            loiMoi.imageUrl = 'URL hình ảnh phải bắt đầu với http:// hoặc https://';
        }

        setLoi(loiMoi);
        return Object.keys(loiMoi).length === 0;
    };

    const xuLyGuiBieuMau = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!kiemTraHopLe()) {
            return;
        }

        const sanPham: SanPham = {
            id: chinhSua ? Number(id) : Date.now(),
            ten: ten.trim(),
            danhMuc,
            gia: Number(gia),
            soLuong: Number(soLuong),
            moTa: moTa.trim(),
            imageUrl: imageUrl.trim()
        };

        if (chinhSua) {
            capNhatSanPham(sanPham);
        } else {
            themSanPham(sanPham);
        }

        navigate('/');
    };

    if (chinhSua && !sanPhamHienTai) {
        return (
            <div className="trang-bieu-mau">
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

    return (
        <div className="trang-bieu-mau">
            <div className="thanh-dieu-huong">
                <Link to="/" className="nut-quay-lai">
                    ← Quay lại danh sách
                </Link>
            </div>

            <div className="noi-dung-bieu-mau">
                <h1 className="tieu-de-bieu-mau">
                    {chinhSua ? '✏️ Chỉnh sửa sản phẩm' : '➕ Thêm sản phẩm mới'}
                </h1>

                <form onSubmit={xuLyGuiBieuMau} className="bieu-mau">
                    <div className="nhom-o-nhap">
                        <label htmlFor="ten" className="nhan-o-nhap">
                            Tên sản phẩm <span className="bat-buoc">*</span>
                        </label>
                        <input
                            id="ten"
                            type="text"
                            value={ten}
                            onChange={(e) => setTen(e.target.value)}
                            className={`o-nhap ${loi.ten ? 'loi' : ''}`}
                            placeholder="Nhập tên sản phẩm..."
                        />
                        {loi.ten && <span className="thong-bao-loi">{loi.ten}</span>}
                    </div>

                    <div className="nhom-o-nhap">
                        <label htmlFor="danh-muc" className="nhan-o-nhap">
                            Danh mục <span className="bat-buoc">*</span>
                        </label>
                        <select
                            id="danh-muc"
                            value={danhMuc}
                            onChange={(e) => setDanhMuc(e.target.value as DanhMuc)}
                            className="o-nhap"
                        >
                            {cacDanhMuc.map(dm => (
                                <option key={dm} value={dm}>{dm}</option>
                            ))}
                        </select>
                    </div>

                    <div className="nhom-o-nhap">
                        <label htmlFor="image-url" className="nhan-o-nhap">
                            URL Hình ảnh <span className="bat-buoc">*</span>
                        </label>
                        <input
                            id="image-url"
                            type="url"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className={`o-nhap ${loi.imageUrl ? 'loi' : ''}`}
                            placeholder="https://example.com/image.jpg"
                        />
                        {loi.imageUrl && <span className="thong-bao-loi">{loi.imageUrl}</span>}
                        {imageUrl && !loi.imageUrl && (
                            <div className="xem-truoc-hinh-anh">
                                <img src={imageUrl} alt="Preview" onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }} />
                            </div>
                        )}
                    </div>

                    <div className="luoi-hai-cot">
                        <div className="nhom-o-nhap">
                            <label htmlFor="gia" className="nhan-o-nhap">
                                Giá (VNĐ) <span className="bat-buoc">*</span>
                            </label>
                            <input
                                id="gia"
                                type="number"
                                value={gia}
                                onChange={(e) => setGia(e.target.value)}
                                className={`o-nhap ${loi.gia ? 'loi' : ''}`}
                                placeholder="0"
                                min="0"
                                step="1000"
                            />
                            {loi.gia && <span className="thong-bao-loi">{loi.gia}</span>}
                        </div>

                        <div className="nhom-o-nhap">
                            <label htmlFor="so-luong" className="nhan-o-nhap">
                                Số lượng <span className="bat-buoc">*</span>
                            </label>
                            <input
                                id="so-luong"
                                type="number"
                                value={soLuong}
                                onChange={(e) => setSoLuong(e.target.value)}
                                className={`o-nhap ${loi.soLuong ? 'loi' : ''}`}
                                placeholder="0"
                                min="0"
                                step="1"
                            />
                            {loi.soLuong && <span className="thong-bao-loi">{loi.soLuong}</span>}
                        </div>
                    </div>

                    <div className="nhom-o-nhap">
                        <label htmlFor="mo-ta" className="nhan-o-nhap">
                            Mô tả <span className="bat-buoc">*</span>
                        </label>
                        <textarea
                            id="mo-ta"
                            value={moTa}
                            onChange={(e) => setMoTa(e.target.value)}
                            className={`o-nhap o-nhap-vung-van-ban ${loi.moTa ? 'loi' : ''}`}
                            placeholder="Nhập mô tả chi tiết về sản phẩm..."
                            rows={5}
                        />
                        {loi.moTa && <span className="thong-bao-loi">{loi.moTa}</span>}
                    </div>

                    <div className="nhom-nut-bieu-mau">
                        <Link to="/" className="nut-huy-bieu-mau">
                            Hủy
                        </Link>
                        <button type="submit" className="nut-gui-bieu-mau">
                            {chinhSua ? 'Cập nhật' : 'Thêm sản phẩm'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BieuMauSanPham;
