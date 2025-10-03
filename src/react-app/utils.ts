import type { Expense } from "./types";

export const formatMoney = (n: string | number, currency = "USD") => {
  const val = Number(n || 0);
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
    }).format(val);
  } catch {
    return `$${val.toFixed(2)}`;
  }
};

export const fetchExpenses = async (): Promise<Expense[]> => {
  const res = await fetch("/api/expenses");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return Array.isArray(data.expenseList) ? data.expenseList : [];
};

export const addExpense = async (expense: Omit<Expense, "id">) => {
  const res = await fetch("/api/addExpense", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || `HTTP ${res.status}`);
  }
  return res.json();
};

export const updateExpense = async (
  id: string | number,
  next: Partial<Expense>
) => {
  const res = await fetch(`/api/expenses/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(next),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || `HTTP ${res.status}`);
  }
  return res.json();
};

export const deleteExpense = async (id: string | number) => {
  const res = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || `HTTP ${res.status}`);
  }
  return res.json();
};
