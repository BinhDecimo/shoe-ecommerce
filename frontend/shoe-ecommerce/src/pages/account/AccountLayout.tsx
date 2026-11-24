import { Outlet } from "react-router-dom";
import PageTitle from "../../components/common/PageTitle";
import AccountSidebar from "../../features/account/components/AccountSidebar";
import { usePageClass } from "../../utils/usePageClass";

export default function AccountLayout() {
  usePageClass("account-page");

  return (
    <>
      <PageTitle
        title="Tài khoản"
        crumbs={[{ label: "Trang chủ", to: "/" }, { label: "Tài khoản" }]}
      />

      <section id="account" className="account section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-4">
            <div className="col-lg-3">
              <AccountSidebar />
            </div>
            <div className="col-lg-9">
              <div className="content-area">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
