import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
} from "@reduxjs/toolkit";

const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id,
});

const initialState = productsAdapter.getInitialState({
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
});

// Mock API 5000 products
function generateProducts(count = 5000) {
  const products = [];
  for (let i = 1; i <= count; i++) {
    products.push({
      id: i,
      name: `Product ${i}`,
      sku: `SKU-${i.toString().padStart(5, "0")}`,
      price: Number((Math.random() * 1000).toFixed(2)),
      quantity: Math.floor(Math.random() * 1000),
      category: i % 2 === 0 ? "Equities" : "Bonds",
    });
  }
  return products;
}

export const fetchInventory = createAsyncThunk(
  "inventory/fetchInventory",
  async () => {
    await new Promise((res) => setTimeout(res, 2000)); // fake 2s delay
    return generateProducts(5000);
  }
);

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    updateProduct: (state, action) => {
      const { id, changes } = action.payload;
      productsAdapter.updateOne(state, { id, changes });
    },
    deleteProduct: (state, action) => {
      productsAdapter.removeOne(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.status = "succeeded";
        productsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to load inventory";
      });
  },
});

export const { updateProduct, deleteProduct } = inventorySlice.actions;

export default inventorySlice.reducer;

// selectors
const selectInventoryState = (state) => state.inventory;

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
} = productsAdapter.getSelectors(selectInventoryState);

// bonus: tổng giá trị tồn kho (price * quantity) :contentReference[oaicite:2]{index=2}
export const selectTotalInventoryValue = createSelector(
  [selectAllProducts],
  (products) =>
    products.reduce((sum, p) => sum + p.price * p.quantity, 0)
);
