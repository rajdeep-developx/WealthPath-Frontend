export function formatCurrency(amount, currency = "INR") {
  const value = Number(amount) || 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function signedAmount(amount, type) {
  const sign = type === "income" ? "+" : "−";
  return `${sign} ${formatCurrency(Math.abs(amount))}`;
}

export const CATEGORY_META = {
  Food: { color: "#E0A458" },
  Transport: { color: "#5B6472" },
  Rent: { color: "#D1495B" },
  Utilities: { color: "#8A93A1" },
  Shopping: { color: "#EDC085" },
  Health: { color: "#2E9873" },
  Entertainment: { color: "#E17685" },
  Salary: { color: "#1F7A5C" },
  Freelance: { color: "#2E9873" },
  Other: { color: "#5B6472" },
};
