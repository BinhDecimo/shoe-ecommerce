// Khớp bảng user_addresses (mô hình hành chính 2 cấp: Tỉnh/Thành phố + Phường/Xã)
export interface Address {
  id: number;
  recipientName: string;
  phone: string;
  provinceCode: string;
  provinceName: string;
  wardCode: string;
  wardName: string;
  addressLine: string;
  isDefault: boolean;
}

export interface Ward {
  code: string;
  name: string;
}
export interface Province {
  code: string;
  name: string;
  wards: Ward[];
}

export interface AddressFormValues {
  recipientName: string;
  phone: string;
  provinceCode: string;
  wardCode: string;
  addressLine: string;
  isDefault: boolean;
}

export type AddressFormErrors = Partial<
  Record<keyof AddressFormValues, string>
>;

export const emptyAddressForm: AddressFormValues = {
  recipientName: "",
  phone: "",
  provinceCode: "",
  wardCode: "",
  addressLine: "",
  isDefault: false,
};
