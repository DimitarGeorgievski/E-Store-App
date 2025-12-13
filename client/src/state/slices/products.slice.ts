import type { Product } from "../../models/product.model";
import {
  createAsyncThunk,
  createSlice,
  type ActionReducerMapBuilder,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { httpService } from "../../services/http.service";
import { saveCartInLocalStorage } from "../../services/data.service";

interface ProductsState {
  value: Product[];
  isLoading: boolean;
}

const initialState: ProductsState = {
  isLoading: false,
  value: [],
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const { data } = await httpService.get("/products");
    const products: Product[] = data.map((product: Product) => ({
      ...product,
      inCart: false,
      quantity: 0,
      price: Number(product.price),
    }));
    return products;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addToCart(state, { payload: selectedProduct }: PayloadAction<Product>) {
      for (const product of state.value) {
        if (product.id === selectedProduct.id) {
          product.inCart = true;
          product.quantity = 1;
          break;
        }
      }
    },
    toggleCart(state, { payload: selectedProduct }: PayloadAction<Product>) {
      for (const product of state.value) {
        if (product.id === selectedProduct.id) {
          product.inCart = !product.inCart;
          product.quantity = product.inCart ? 1 : 0;
          break;
        }
      }
    },
    removeFromCart(
      state,
      { payload: selectedProduct }: PayloadAction<Product>
    ) {
      for (const product of state.value) {
        if (product.id === selectedProduct.id) {
          product.inCart = false;
          product.quantity = 0;
          break;
        }
      }
    },
    addProductQuantity(
      state,
      { payload: selectedProduct }: PayloadAction<Product>
    ) {
      for (const product of state.value) {
        if (product.id === selectedProduct.id) {
          product.quantity++;
          break;
        }
      }
    },
    removeProductQuantity(
      state,
      { payload: selectedProduct }: PayloadAction<Product>
    ) {
      for (const product of state.value) {
        if (product.id === selectedProduct.id) {
          product.quantity--;
          break;
        }
      }
    },
    resetCart(state) {
      for (const product of state.value) {
        product.quantity = 0;
        product.inCart = false;
      }
      saveCartInLocalStorage([])
    },
    setupLocalStorageCart(
      state,
      { payload: cartProducts }: PayloadAction<Product[]>
    ) {
      cartProducts.forEach((cartProduct) => {
        for (const product of state.value) {
          if (cartProduct.id === product.id) {
            product.inCart = cartProduct.inCart;
            product.quantity = cartProduct.quantity;
            break;
          }
        }
      });
    },
  },
  extraReducers: (builder: ActionReducerMapBuilder<ProductsState>) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.value = action.payload;
      state.isLoading = false;
    });
    builder.addCase(fetchProducts.rejected, (state) => {
      state.isLoading = false;
    });
  },
});

export const {
  addToCart,
  toggleCart,
  removeFromCart,
  addProductQuantity,
  removeProductQuantity,
  resetCart,
  setupLocalStorageCart,
} = productsSlice.actions;

export default productsSlice;
