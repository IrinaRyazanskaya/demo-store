import { Navigate, Route, Routes } from "react-router-dom";
import { ProductsListPage } from "./pages/products-list";
import { ProductDetailsPage } from "./pages/product-details";
import { CreateProductPage } from "./pages/create-product";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<ProductsListPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/create-product" element={<CreateProductPage />} />
        <Route path="*" element={<p>Страница не найдена</p>} />
      </Routes>
    </>
  );
}

export default App;
