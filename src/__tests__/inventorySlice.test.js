import inventoryReducer, {
  updateProduct,
  deleteProduct,
} from "../features/inventory/inventorySlice";

test("updateProduct updates product quantity", () => {
  const initialState = {
    ids: [1],
    entities: {
      1: { id: 1, name: "P1", quantity: 10, price: 100 },
    },
    status: "idle",
    error: null,
  };

  const next = inventoryReducer(
    initialState,
    updateProduct({ id: 1, changes: { quantity: 20 } })
  );

  expect(next.entities[1].quantity).toBe(20);
});

test("deleteProduct removes product", () => {
  const initialState = {
    ids: [1],
    entities: { 1: { id: 1, name: "P1" } },
    status: "idle",
    error: null,
  };

  const next = inventoryReducer(initialState, deleteProduct(1));
  expect(next.ids).toHaveLength(0);
});
