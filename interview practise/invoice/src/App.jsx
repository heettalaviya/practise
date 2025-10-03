import React, { useState } from "react";
import "./App.css";

export default function InvoiceCalculator() {
  const [items, setItems] = useState([
    { name: "", qty: 1, price: 0, discount: 0 },
  ]);
  const [taxRate, setTaxRate] = useState(0);

  // Handle item field changes
  const handleChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value === "" ? "" : Number(value) || 0;
    if (field === "name") updatedItems[index][field] = value;
    setItems(updatedItems);
  };

  // Add new item row
  const addItem = () => {
    setItems([...items, { name: "", qty: 1, price: 0, discount: 0 }]);
  };

  // Reset invoice
  const resetInvoice = () => {
    setItems([{ name: "", qty: 1, price: 0, discount: 0 }]);
    setTaxRate(0);
  };

  // Calculate totals
  const calculateTotals = () => {
    let subtotal = 0;
    let totalDiscount = 0;

    items.forEach((item) => {
      const qty = Number(item.qty) || 0;
      const price = Number(item.price) || 0;
      const discount = Number(item.discount) || 0;

      const itemTotal = qty * price;
      const discountAmt = (itemTotal * discount) / 100;

      subtotal += itemTotal;
      totalDiscount += discountAmt;
    });

    const taxable = subtotal - totalDiscount;
    const tax = (taxable * (Number(taxRate) || 0)) / 100;
    const grandTotal = taxable + tax;

    return { subtotal, totalDiscount, tax, grandTotal };
  };

  const totals = calculateTotals();

  return (
    <div className="invoice-container">
      <h2>🧾 Invoice Calculator</h2>

      <table>
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Discount (%)</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => {
            const qty = Number(item.qty) || 0;
            const price = Number(item.price) || 0;
            const discount = Number(item.discount) || 0;

            const itemTotal = qty * price;
            const discountAmt = (itemTotal * discount) / 100;
            const finalTotal = itemTotal - discountAmt;

            return (
              <tr key={i}>
                <td>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleChange(i, "name", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) => handleChange(i, "qty", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="0"
                    value={item.price}
                    onChange={(e) => handleChange(i, "price", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={item.discount}
                    onChange={(e) => handleChange(i, "discount", e.target.value)}
                  />
                </td>
                <td>₹{finalTotal.toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <button className="add-btn" onClick={addItem}>
        + Add Item
      </button>

      <div className="tax-input">
        <label>Tax Rate (%): </label>
        <input
          type="number"
          value={taxRate}
          onChange={(e) => setTaxRate(e.target.value)}
        />
      </div>

      <div className="summary">
        <p>Subtotal: ₹{totals.subtotal.toFixed(2)}</p>
        <p>Total Discount: ₹{totals.totalDiscount.toFixed(2)}</p>
        <p>Tax: ₹{totals.tax.toFixed(2)}</p>
        <h3>Grand Total: ₹{totals.grandTotal.toFixed(2)}</h3>
      </div>

      <button className="reset-btn" onClick={resetInvoice}>
        Reset
      </button>
    </div>
  );
}
