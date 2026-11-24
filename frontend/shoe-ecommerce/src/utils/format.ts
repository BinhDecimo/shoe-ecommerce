export const formatVND = (value: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    value,
  );

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN");

export function toggleItem<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export const formatDateTime = (iso: string) => new Date(iso).toLocaleString('vi-VN')