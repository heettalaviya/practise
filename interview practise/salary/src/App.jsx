import React, { useState } from "react";
import "./App.css";

function SalaryCalculator() {
  const [basic, setBasic] = useState("");
  const [allowances, setAllowances] = useState("");
  const [deductions, setDeductions] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [overtimeHours, setOvertimeHours] = useState("");
  const [overtimeRate, setOvertimeRate] = useState("");

  const [result, setResult] = useState(null);

  const calculateSalary = () => {
    const basicNum = parseFloat(basic) || 0;
    const allowNum = parseFloat(allowances) || 0;
    const dedNum = parseFloat(deductions) || 0;
    const taxNum = parseFloat(taxRate) || 0;
    const otHours = parseFloat(overtimeHours) || 0;
    const otRate = parseFloat(overtimeRate) || 0;

    if (basicNum <= 0) {
      alert("Please enter valid Basic Salary");
      return;
    }

    const gross = basicNum + allowNum;
    const taxDeduction = (gross * taxNum) / 100;
    const totalDeductions = dedNum + taxDeduction;
    const net = gross - totalDeductions;
    const overtime = otHours * otRate;
    const totalSalary = net + overtime;

    setResult({
      gross,
      totalDeductions,
      net,
      overtime,
      totalSalary,
    });
  };

  const resetForm = () => {
    setBasic("");
    setAllowances("");
    setDeductions("");
    setTaxRate("");
    setOvertimeHours("");
    setOvertimeRate("");
    setResult(null);
  };

  return (
    <div className="calculator-container">
      <h2>💰 Salary Calculator</h2>

      <div className="form-section">
        <label>Basic Salary:</label>
        <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} />

        <label>Allowances:</label>
        <input type="number" value={allowances} onChange={(e) => setAllowances(e.target.value)} />

        <label>Other Deductions:</label>
        <input type="number" value={deductions} onChange={(e) => setDeductions(e.target.value)} />

        <label>Tax Rate (%):</label>
        <input type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />

        <label>Overtime Hours:</label>
        <input type="number" value={overtimeHours} onChange={(e) => setOvertimeHours(e.target.value)} />

        <label>Overtime Rate:</label>
        <input type="number" value={overtimeRate} onChange={(e) => setOvertimeRate(e.target.value)} />
      </div>

      <div className="button-section">
        <button onClick={calculateSalary}>Calculate</button>
        <button onClick={resetForm} className="reset">Reset</button>
      </div>

      {result && (
        <div className="result-section">
          <h3>Salary Breakdown</h3>
          <p><strong>Gross Salary:</strong> ₹{result.gross.toFixed(2)}</p>
          <p><strong>Total Deductions:</strong> ₹{result.totalDeductions.toFixed(2)}</p>
          <p><strong>Net Salary:</strong> ₹{result.net.toFixed(2)}</p>
          <p><strong>Overtime Earnings:</strong> ₹{result.overtime.toFixed(2)}</p>
          <p><strong>Total Salary:</strong> ₹{result.totalSalary.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default SalaryCalculator;
