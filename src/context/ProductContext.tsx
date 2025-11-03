import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { SanPham, ProductAction, ProductState } from '../types/SanPham';
import { danhSachSanPhamKhoiTao } from '../data/danhSachSanPhamKhoiTao';

const ProductContext = createContext<{
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
} | undefined>(undefined);

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return {
        ...state,
        sanPhams: [...state.sanPhams, action.payload]
      };
    
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        sanPhams: state.sanPhams.map(sp =>
          sp.id === action.payload.id ? action.payload : sp
        )
      };
    
    case 'DELETE_PRODUCT':
      return {
        ...state,
        sanPhams: state.sanPhams.filter(sp => sp.id !== action.payload)
      };
    
    case 'SET_PRODUCTS':
      return {
        ...state,
        sanPhams: action.payload
      };
    
    default:
      return state;
  }
};

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, {
    sanPhams: danhSachSanPhamKhoiTao
  });

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const useProductActions = () => {
  const { dispatch } = useProducts();

  const themSanPham = (sanPham: SanPham) => {
    dispatch({ type: 'ADD_PRODUCT', payload: sanPham });
  };

  const capNhatSanPham = (sanPham: SanPham) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: sanPham });
  };

  const xoaSanPham = (id: number) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: id });
  };

  return { themSanPham, capNhatSanPham, xoaSanPham };
};
