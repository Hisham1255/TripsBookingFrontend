export const formatNumber = (value) =>
    new Intl.NumberFormat("ar-EG", {
      useGrouping: false, // يمنع فواصل الآلاف
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value ?? 0);