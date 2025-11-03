import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts, useProductActions } from '../context/ProductContext';
import { BoLocSanPham } from '../types/SanPham';
import TheSanPham from '../components/TheSanPham';
import ThanhTimKiem from '../components/ThanhTimKiem';
import BoLoc from '../components/BoLoc';
import PhanTrang from '../components/PhanTrang';
import './DanhSachSanPham.css';

const SO_LUONG_MOI_TRANG = 6;

const DanhSachSanPham: React.FC = () => {
    const { state } = useProducts();
    const { xoaSanPham } = useProductActions();
    
    const [giaTriTimKiem, setGiaTriTimKiem] = useState('');
    const [boLoc, setBoLoc] = useState<BoLocSanPham>({});
    const [trangHienTai, setTrangHienTai] = useState(1);

    // Lọc sản phẩm theo từ khóa và bộ lọc
    const sanPhamsDaLoc = useMemo(() => {
        return state.sanPhams.filter(sp => {
            // Lọc theo từ khóa tìm kiếm
            const khopTuKhoa = giaTriTimKiem === '' || 
                sp.ten.toLowerCase().includes(giaTriTimKiem.toLowerCase()) ||
                sp.moTa.toLowerCase().includes(giaTriTimKiem.toLowerCase());
            
            // Lọc theo danh mục
            const khopDanhMuc = !boLoc.danhMuc || sp.danhMuc === boLoc.danhMuc;
            
            // Lọc theo giá tối thiểu
            const khopGiaMin = !boLoc.giaMin || sp.gia >= boLoc.giaMin;
            
            // Lọc theo giá tối đa
            const khopGiaMax = !boLoc.giaMax || sp.gia <= boLoc.giaMax;
            
            return khopTuKhoa && khopDanhMuc && khopGiaMin && khopGiaMax;
        });
    }, [state.sanPhams, giaTriTimKiem, boLoc]);

    // Tính toán phân trang
    const tongSoTrang = Math.ceil(sanPhamsDaLoc.length / SO_LUONG_MOI_TRANG);
    const chiSoBatDau = (trangHienTai - 1) * SO_LUONG_MOI_TRANG;
    const chiSoKetThuc = chiSoBatDau + SO_LUONG_MOI_TRANG;
    const sanPhamsHienThi = sanPhamsDaLoc.slice(chiSoBatDau, chiSoKetThuc);

    // Reset về trang 1 khi thay đổi bộ lọc hoặc tìm kiếm
    const thayDoiTimKiem = (giaTriMoi: string) => {
        setGiaTriTimKiem(giaTriMoi);
        setTrangHienTai(1);
    };

    const thayDoiBoLoc = (boLocMoi: BoLocSanPham) => {
        setBoLoc(boLocMoi);
        setTrangHienTai(1);
    };

    const xuLyXoa = async (id: number) => {
        await xoaSanPham(id);
        
        // Nếu xóa sản phẩm cuối cùng của trang hiện tại, quay về trang trước
        if (sanPhamsHienThi.length === 1 && trangHienTai > 1) {
            setTrangHienTai(trangHienTai - 1);
        }
    };

    return (
        <div className="trang-danh-sach">
            <div className="tieu-de-container">
                <h1 className="tieu-de-trang">Danh Sách Sản Phẩm</h1>
                <Link to="/add" className="nut-them-moi">
                    <span className="icon-them">+</span>
                    Thêm sản phẩm mới
                </Link>
            </div>

            <ThanhTimKiem
                giaTriTimKiem={giaTriTimKiem}
                thayDoiTimKiem={thayDoiTimKiem}
            />

            <BoLoc
                boLoc={boLoc}
                thayDoiBoLoc={thayDoiBoLoc}
            />

            {sanPhamsHienThi.length === 0 ? (
                <div className="thong-bao-trong">
                    <div className="icon-trong">📦</div>
                    <h3>Không tìm thấy sản phẩm</h3>
                    <p>Thử điều chỉnh bộ lọc hoặc tìm kiếm với từ khóa khác</p>
                </div>
            ) : (
                <>
                    <div className="luoi-san-pham">
                        {sanPhamsHienThi.map(sp => (
                            <TheSanPham
                                key={sp.id}
                                sanPham={sp}
                                xuLyXoa={xuLyXoa}
                            />
                        ))}
                    </div>

                    <PhanTrang
                        trangHienTai={trangHienTai}
                        tongSoTrang={tongSoTrang}
                        thayDoiTrang={setTrangHienTai}
                        soLuongMoiTrang={SO_LUONG_MOI_TRANG}
                        tongSoSanPham={sanPhamsDaLoc.length}
                    />
                </>
            )}
        </div>
    );
};

export default DanhSachSanPham;
