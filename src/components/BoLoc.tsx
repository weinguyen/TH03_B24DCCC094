import React from 'react';
import { BoLocSanPham, DanhMuc } from '../types/SanPham';
import './BoLoc.css';

interface PropsBoLoc {
    boLoc: BoLocSanPham;
    thayDoiBoLoc: (boLocMoi: BoLocSanPham) => void;
}

const cacDanhMuc: DanhMuc[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const BoLoc: React.FC<PropsBoLoc> = ({ boLoc, thayDoiBoLoc }) => {
    const xuLyThayDoiDanhMuc = (e: React.ChangeEvent<HTMLSelectElement>) => {
        thayDoiBoLoc({
            ...boLoc,
            danhMuc: e.target.value === 'all' ? undefined : e.target.value as DanhMuc
        });
    };

    const xuLyThayDoiGiaMin = (e: React.ChangeEvent<HTMLInputElement>) => {
        thayDoiBoLoc({
            ...boLoc,
            giaMin: e.target.value ? Number(e.target.value) : undefined
        });
    };

    const xuLyThayDoiGiaMax = (e: React.ChangeEvent<HTMLInputElement>) => {
        thayDoiBoLoc({
            ...boLoc,
            giaMax: e.target.value ? Number(e.target.value) : undefined
        });
    };

    const xuLyXoaBoLoc = () => {
        thayDoiBoLoc({
            danhMuc: undefined,
            giaMin: undefined,
            giaMax: undefined
        });
    };

    return (
        <div className="bo-loc-container">
            <div className="bo-loc">
                <div className="nhom-bo-loc">
                    <label htmlFor="danh-muc" className="nhan-bo-loc">Danh mục</label>
                    <select
                        id="danh-muc"
                        value={boLoc.danhMuc || 'all'}
                        onChange={xuLyThayDoiDanhMuc}
                        className="o-nhap-bo-loc"
                    >
                        <option value="all">Tất cả</option>
                        {cacDanhMuc.map(dm => (
                            <option key={dm} value={dm}>{dm}</option>
                        ))}
                    </select>
                </div>

                <div className="nhom-bo-loc">
                    <label htmlFor="gia-min" className="nhan-bo-loc">Giá tối thiểu</label>
                    <input
                        id="gia-min"
                        type="number"
                        value={boLoc.giaMin || ''}
                        onChange={xuLyThayDoiGiaMin}
                        placeholder="0"
                        className="o-nhap-bo-loc"
                        min="0"
                    />
                </div>

                <div className="nhom-bo-loc">
                    <label htmlFor="gia-max" className="nhan-bo-loc">Giá tối đa</label>
                    <input
                        id="gia-max"
                        type="number"
                        value={boLoc.giaMax || ''}
                        onChange={xuLyThayDoiGiaMax}
                        placeholder="∞"
                        className="o-nhap-bo-loc"
                        min="0"
                    />
                </div>

                <button onClick={xuLyXoaBoLoc} className="nut-xoa-bo-loc">
                    Xóa bộ lọc
                </button>
            </div>
        </div>
    );
};

export default BoLoc;
