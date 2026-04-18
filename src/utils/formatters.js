export const formatCurrency = (value) => {
  if (Math.abs(value) < 0.0001) return "₹0.00";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatNumber = (value, decimals = 4) => {
  if (!value || Math.abs(value) < 0.000001) return "0";

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
  }).format(value);
};
