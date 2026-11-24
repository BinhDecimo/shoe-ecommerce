import { provinces } from "./mockData";
import type { Address, AddressFormErrors, AddressFormValues } from "./types";

export function validateAddressForm(v: AddressFormValues): AddressFormErrors {
  const errors: AddressFormErrors = {};
  if (!v.recipientName.trim())
    errors.recipientName = "Vui lòng nhập họ tên người nhận";
  if (!v.phone.trim()) errors.phone = "Vui lòng nhập số điện thoại";
  else if (!/^[0-9+\s]{9,15}$/.test(v.phone.trim()))
    errors.phone = "Số điện thoại không hợp lệ";
  if (!v.provinceCode) errors.provinceCode = "Vui lòng chọn Tỉnh/Thành phố";
  if (!v.wardCode) errors.wardCode = "Vui lòng chọn Phường/Xã";
  if (!v.addressLine.trim())
    errors.addressLine = "Vui lòng nhập số nhà, tên đường";
  return errors;
}

// Chuyển form -> Address (ghi cả code lẫn name như ERD user_addresses)
export function formToAddress(v: AddressFormValues, id: number): Address {
  const province = provinces.find((p) => p.code === v.provinceCode);
  const ward = province?.wards.find((w) => w.code === v.wardCode);
  return {
    id,
    recipientName: v.recipientName.trim(),
    phone: v.phone.trim(),
    provinceCode: v.provinceCode,
    provinceName: province?.name ?? "",
    wardCode: v.wardCode,
    wardName: ward?.name ?? "",
    addressLine: v.addressLine.trim(),
    isDefault: v.isDefault,
  };
}

export function addressToForm(a: Address): AddressFormValues {
  return {
    recipientName: a.recipientName,
    phone: a.phone,
    provinceCode: a.provinceCode,
    wardCode: a.wardCode,
    addressLine: a.addressLine,
    isDefault: a.isDefault,
  };
}

export const formatAddress = (
  a: Pick<Address, "addressLine" | "wardName" | "provinceName">,
) => `${a.addressLine}, ${a.wardName}, ${a.provinceName}`;
