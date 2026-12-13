import { Link } from "react-router-dom";
import PageTitle from "../../components/common/PageTitle";
import SearchForm from "../../components/layout/SearchForm";
import { usePageClass } from "../../utils/usePageClass";

export default function NotFoundPage() {
  usePageClass("page-404");

  return (
    <>
      <PageTitle
        title="404"
        crumbs={[{ label: "Trang chủ", to: "/" }, { label: "404" }]}
      />

      <section id="error-404" className="error-404 section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="text-center">
            <div className="error-icon mb-4">
              <i className="bi bi-exclamation-circle" />
            </div>
            <h1 className="error-code mb-4">404</h1>
            <h2 className="error-title mb-3">Ồ! Không tìm thấy trang</h2>
            <p className="error-text mb-4">
              Trang bạn đang tìm có thể đã bị xóa, đổi tên hoặc tạm thời không
              khả dụng.
            </p>

            <div className="search-box mb-4">
              <SearchForm />
            </div>

            <div className="error-action">
              <Link to="/" className="btn btn-primary">
                Quay lại trang chủ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
