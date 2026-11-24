import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchForm({ className = "" }: { className?: string }) {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = keyword.trim();
    navigate(q ? `/products?keyword=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <form className={`search-form ${className}`} onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Tìm kiếm sản phẩm..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button className="btn" type="submit" aria-label="Tìm kiếm">
          <i className="bi bi-search" />
        </button>
      </div>
    </form>
  );
}
