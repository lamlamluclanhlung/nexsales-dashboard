import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInventory,
  selectAllProducts,
  deleteProduct,
  selectTotalInventoryValue,
} from "../features/inventory/inventorySlice";
import { DataTable } from "../components/DataTable";
import Modal from "../components/Modal";
import { selectUser } from "../features/auth/authSlice";
import { showToast } from "../features/ui/uiSlice";

const PAGE_SIZE = 50;

const InventoryRow = React.memo(function InventoryRow({
  product,
  canDelete,
  onDeleteClick,
}) {
  console.log("Render row", product.id);
  return (
    <tr>
      <td>{product.name}</td>
      <td>{product.sku}</td>
      <td>{product.category}</td>
      <td>{product.price.toFixed(2)}</td>
      <td>{product.quantity}</td>
      <td>
        {canDelete && (
          <button onClick={() => onDeleteClick(product.id)}>Delete</button>
        )}
      </td>
    </tr>
  );
});

export default function InventoryPage() {
  const dispatch = useDispatch();
  const products = useSelector(selectAllProducts);
  const status = useSelector((state) => state.inventory.status);
  const error = useSelector((state) => state.inventory.error);
  const totalValue = useSelector(selectTotalInventoryValue);
  const user = useSelector(selectUser);

  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchInventory());
    }
  }, [status, dispatch]);

  const filteredProducts = useMemo(() => {
    const term = filter.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term)
    );
  }, [products, filter]);

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const pagedProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, page]);

  const handleDeleteAsk = useCallback((id) => {
    setDeleteId(id);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (!deleteId) return;
    dispatch(deleteProduct(deleteId));
    dispatch(
      showToast({ type: "success", message: `Deleted product ${deleteId}` })
    );
    setDeleteId(null);
  }, [deleteId, dispatch]);

  const canDelete = user?.role === "admin";

  if (status === "loading") return <p>Loading inventory...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Live Inventory Feed</h2>
      <p>Total products: {products.length}</p>
      <p>Total value: ${totalValue.toFixed(2)}</p>

      <div style={{ margin: "8px 0" }}>
        <input
          placeholder="Filter by name or SKU..."
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
        />
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pagedProducts.map((p) => (
            <InventoryRow
              key={p.id}
              product={p}
              canDelete={canDelete}
              onDeleteClick={handleDeleteAsk}
            />
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 8 }}>
        Page {page} / {totalPages}
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          style={{ marginLeft: 8 }}
        >
          Prev
        </button>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          style={{ marginLeft: 8 }}
        >
          Next
        </button>
      </div>

      <Modal
        isOpen={deleteId != null}
        title="Confirm delete"
        onClose={() => setDeleteId(null)}
      >
        <p>Are you sure you want to delete product {deleteId}?</p>
        <button onClick={handleConfirmDelete}>Yes, delete</button>
        <button onClick={() => setDeleteId(null)}>Cancel</button>
      </Modal>
    </div>
  );
}
