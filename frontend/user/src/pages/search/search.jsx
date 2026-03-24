import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/footer";
import ProductCard from "../../components/ProductCard";
import { productApi } from "../../services/api";

export default function SearchPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const q = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return (params.get("q") ?? "").trim();
  }, [location.search]);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!q) {
      setProducts([]);
      return;
    }

    setLoading(true);
    productApi
      .search(q)
      .then((data) => {
        const raw = data.products ?? data ?? [];
        setProducts(
          raw.map((p) => ({
            id: p._id,
            name: p.name,
            price: p.price,
            originalPrice: p.originalPrice ?? (p.discountPrice ? p.price : Math.round((p.price ?? 0) * 1.2)),
            rating: p.avgRating ?? 4.5,
            reviewCount: p.reviewCount ?? 0,
            images: p.images?.length ? p.images : [{ url: "" }],
          }))
        );
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <>
      <Header />

      <main className="container">
        <div className="breadcrumb">
          <span onClick={() => navigate("/")}>Trang chủ</span> / <strong>Tìm kiếm</strong>
        </div>

        <h2 className="page-title" style={{ marginTop: 12 }}>
          Kết quả cho: {q ? `"${q}"` : "—"}
        </h2>

        {loading ? (
          <p style={{ textAlign: "center", padding: "32px 0" }}>Đang tải...</p>
        ) : products.length === 0 ? (
          <p style={{ textAlign: "center", padding: "32px 0" }}>
            {q ? "Không tìm thấy sản phẩm." : "Hãy nhập từ khóa để tìm kiếm."}
          </p>
        ) : (
          <div className="product-grid" style={{ marginTop: 16 }}>
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

