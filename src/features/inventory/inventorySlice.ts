import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type Item = {
  id: number;
  make: string;
  model: string;
  exteriorColor: string;
  year: number;
  imageUrl: string;
  bodyStyle: string;
  msrp: number;
};

type InventoryState = {
  favorites: Item[];
  orderDetails: Item[];
};

const initialState: InventoryState = {
  favorites: [],
  orderDetails: [],
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Item>) => {
      const exists = state.favorites.some((f) => f.id === action.payload.id);
      if (!exists) state.favorites.push(action.payload);
    },
    removeFavorite: (state, action: PayloadAction<Item>) => {
      state.favorites = state.favorites.filter(
        (f) => f.id !== action.payload.id
      );
    },

    addToOrder: (state, action: PayloadAction<Item>) => {
      state.orderDetails.push(action.payload);
    },
    removeFromOrder: (state, action: PayloadAction<Item>) => {
      state.orderDetails = state.orderDetails.filter(
        (o) => o.id !== action.payload.id
      );
    },
  },
});

export const { addFavorite, removeFavorite, addToOrder, removeFromOrder } =
  inventorySlice.actions;

export default inventorySlice.reducer;
