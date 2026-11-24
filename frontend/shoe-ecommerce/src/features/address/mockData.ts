import type { Address, Province } from "./types";

const makeWards = (provinceCode: string, names: string[]) =>
  names.map((name, i) => ({ code: `${provinceCode}-${i + 1}`, name }));

// TODO: thay bằng API danh mục hành chính 2 cấp (nguồn dữ liệu chưa chốt)
export const provinces: Province[] = [
  {
    code: "79",
    name: "TP. Hồ Chí Minh",
    wards: makeWards("79", [
      "Phường Bến Nghé",
      "Phường Sài Gòn",
      "Phường Thủ Dầu Một",
      "Phường Chánh Hiệp",
    ]),
  },
  {
    code: "01",
    name: "Hà Nội",
    wards: makeWards("01", [
      "Phường Hoàn Kiếm",
      "Phường Cầu Giấy",
      "Phường Ba Đình",
    ]),
  },
  {
    code: "48",
    name: "Đà Nẵng",
    wards: makeWards("48", [
      "Phường Hải Châu",
      "Phường Thanh Khê",
      "Phường Sơn Trà",
    ]),
  },
];

export const mockAddresses: Address[] = [
  {
    id: 1,
    recipientName: "Nguyễn Văn A",
    phone: "0912345678",
    provinceCode: "79",
    provinceName: "TP. Hồ Chí Minh",
    wardCode: "79-3",
    wardName: "Phường Thủ Dầu Một",
    addressLine: "123 Đường Cách Mạng Tháng 8",
    isDefault: true,
  },
  {
    id: 2,
    recipientName: "Nguyễn Văn A",
    phone: "0988765432",
    provinceCode: "79",
    provinceName: "TP. Hồ Chí Minh",
    wardCode: "79-1",
    wardName: "Phường Bến Nghé",
    addressLine: "456 Lê Lợi (văn phòng)",
    isDefault: false,
  },
];
