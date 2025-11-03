import React from 'react';
import './PhanTrang.css';

interface PropsPhanTrang {
    trangHienTai: number;
    tongSoTrang: number;
    thayDoiTrang: (trang: number) => void;
    soLuongMoiTrang: number;
    tongSoSanPham: number;
}

const PhanTrang: React.FC<PropsPhanTrang> = ({
    trangHienTai,
    tongSoTrang,
    thayDoiTrang,
    soLuongMoiTrang,
    tongSoSanPham
}) => {
    const sanPhamBatDau = (trangHienTai - 1) * soLuongMoiTrang + 1;
    const sanPhamKetThuc = Math.min(trangHienTai * soLuongMoiTrang, tongSoSanPham);

    const xuLyTrangTruoc = () => {
        if (trangHienTai > 1) {
            thayDoiTrang(trangHienTai - 1);
        }
    };

    const xuLyTrangSau = () => {
        if (trangHienTai < tongSoTrang) {
            thayDoiTrang(trangHienTai + 1);
        }
    };

    const taoSoTrang = () => {
        const cacTrang: (number | string)[] = [];
        
        if (tongSoTrang <= 7) {
            for (let i = 1; i <= tongSoTrang; i++) {
                cacTrang.push(i);
            }
        } else {
            cacTrang.push(1);
            
            if (trangHienTai > 3) {
                cacTrang.push('...');
            }
            
            for (let i = Math.max(2, trangHienTai - 1); i <= Math.min(tongSoTrang - 1, trangHienTai + 1); i++) {
                cacTrang.push(i);
            }
            
            if (trangHienTai < tongSoTrang - 2) {
                cacTrang.push('...');
            }
            
            cacTrang.push(tongSoTrang);
        }
        
        return cacTrang;
    };

    if (tongSoTrang <= 1) return null;

    return (
        <div className="phan-trang-container">
            <div className="thong-tin-phan-trang">
                Hiển thị {sanPhamBatDau} - {sanPhamKetThuc} của {tongSoSanPham} sản phẩm
            </div>
            
            <div className="dieu-khien-phan-trang">
                <button
                    onClick={xuLyTrangTruoc}
                    disabled={trangHienTai === 1}
                    className="nut-phan-trang nut-mui-ten"
                    aria-label="Trang trước"
                >
                    ←
                </button>

                {taoSoTrang().map((trang, index) => (
                    typeof trang === 'number' ? (
                        <button
                            key={index}
                            onClick={() => thayDoiTrang(trang)}
                            className={`nut-phan-trang ${trang === trangHienTai ? 'active' : ''}`}
                        >
                            {trang}
                        </button>
                    ) : (
                        <span key={index} className="dau-ba-cham">{trang}</span>
                    )
                ))}

                <button
                    onClick={xuLyTrangSau}
                    disabled={trangHienTai === tongSoTrang}
                    className="nut-phan-trang nut-mui-ten"
                    aria-label="Trang sau"
                >
                    →
                </button>
            </div>
        </div>
    );
};

export default PhanTrang;
