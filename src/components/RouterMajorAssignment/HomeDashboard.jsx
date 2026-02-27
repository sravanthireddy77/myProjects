import { Outlet, Link } from "react-router-dom";
const HomeDashboard = () => {
  return;
  <div>
    <header
      style={{
        background: "#333",
        color: "#fff",
        padding: "1rem",
      }}
    >
      <h2>Dashboard</h2>
    </header>
    <div
      style={{
        display: "flex",
      }}
    >
      <aside
        style={{
          width: "200px",
          background: "#eee",
          padding: "1rem",
        }}
      >
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </aside>
      <main
        style={{
          padding: "1rem",
          flex: 1,
        }}
      >
        {/* Nested routes will render here */}
        <Outlet />
      </main>
    </div>
    <footer
      style={{
        background: "#333",
        color: "#fff",
        padding: "1rem",
        marginTop: "1rem",
      }}
    >
      © 2025 My App
    </footer>
  </div>;
};
export default HomeDashboard;
