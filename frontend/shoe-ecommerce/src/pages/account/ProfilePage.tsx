import { useState } from "react";
import { mockUser } from "../../features/account/mockData";

export default function ProfilePage() {
  const [fullName, setFullName] = useState(mockUser.fullName);
  const [phone, setPhone] = useState(mockUser.phone);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: PUT /api/users/me { fullName, phone }. Trường nào được sửa và có cho đổi email không là TBD-05.
    setMessage("Thông tin của bạn đã được lưu.");
  };

  return (
    <div>
      <div className="section-header">
        <h2>Thông tin cá nhân</h2>
      </div>

      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="profile-name">
              Họ và tên
            </label>
            <input
              id="profile-name"
              className="form-control"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="profile-phone">
              Số điện thoại
            </label>
            <input
              id="profile-phone"
              type="tel"
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="col-md-12">
            <label className="form-label" htmlFor="profile-email">
              Email
            </label>
            <input
              id="profile-email"
              type="email"
              className="form-control"
              value={mockUser.email}
              readOnly
            />
            <div className="small mt-1">
              {mockUser.emailVerifiedAt ? (
                <span className="text-success">
                  <i className="bi bi-patch-check" /> Email đã được xác thực
                </span>
              ) : (
                <span className="text-warning">
                  <i className="bi bi-exclamation-circle" /> Email chưa được xác
                  thực
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="form-buttons mt-3">
          <button type="submit" className="btn-save">
            Lưu thay đổi
          </button>
        </div>
        {message && <div className="text-success mt-2">{message}</div>}
      </form>
    </div>
  );
}
