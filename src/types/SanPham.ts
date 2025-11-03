export type DanhMuc = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface SanPham {
  id: number;
  ten: string;
  danhMuc: DanhMuc;
  gia: number;
  soLuong: number;
  moTa: string;
  imageUrl: string;
}

export type ProductAction =
  | { type: 'ADD_PRODUCT'; payload: SanPham }
  | { type: 'UPDATE_PRODUCT'; payload: SanPham }
  | { type: 'DELETE_PRODUCT'; payload: number }
  | { type: 'SET_PRODUCTS'; payload: SanPham[] };

export interface ProductState {
  sanPhams: SanPham[];
}

export interface BoLocSanPham {
  tuKhoa?: string;
  danhMuc?: DanhMuc;
  giaMin?: number;
  giaMax?: number;
}
