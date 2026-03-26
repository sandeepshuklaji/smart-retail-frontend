import React, { useEffect, useState } from "react";
import API from "../utils/api";

const Items = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: "",
    sku: "",
    price: "",
    quantity: "",
    gst_rate: "",
    min_stock: "",
    business_id: 4 // 🔴 for now fixed (later dynamic)
  });

  // Fetch items
  const fetchItems = async () => {
    try {
      const res = await API.get(`/items?business_id=${form.business_id}`);
      setItems(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add item
  const handleSubmit = async () => {
    try {
      await API.post("/items/add", form);
      alert("Item added");

      fetchItems(); // refresh list
    } catch (err) {
      alert("Error adding item");
    }
  };

  return (
    <div>
      <h2>Inventory</h2>

      {/* Add Item Form */}
      <div style={{ marginBottom: "20px" }}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="sku" placeholder="SKU" onChange={handleChange} />
        <input name="price" placeholder="Price" onChange={handleChange} />
        <input name="quantity" placeholder="Quantity" onChange={handleChange} />
        <input name="gst_rate" placeholder="GST %" onChange={handleChange} />
        <input name="min_stock" placeholder="Min Stock" onChange={handleChange} />

        <button onClick={handleSubmit}>Add Item</button>
      </div>

      {/* Items Table */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Price</th>
            <th>Qty</th>
            <th>GST</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.sku}</td>
              <td>{item.price}</td>
              <td>{item.quantity}</td>
              <td>{item.gst_rate}%</td>
              <td>
                {item.is_low_stock ? (
                  <span style={{ color: "red" }}>Low Stock</span>
                ) : (
                  "OK"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Items;