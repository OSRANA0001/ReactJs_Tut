import { BrowserRouter, Link, Route, Routes } from "react-router";
import "./header34.css";

function Day34() {
  return (
    <BrowserRouter>
      <div className="header34">
        <Link to="/" className="logo">Logo</Link>
        <nav>
          <ul>
            <li><Link to="/">Home Page</Link></li>
            <li><Link to="/about">About Page</Link></li>
            <li><Link to="/login">Login Page</Link></li>
          </ul>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<h2>Home Page</h2>} />
        <Route path="/about" element={<h2>About Page</h2>} />
        <Route path="/login" element={<h2>Login Page</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default Day34;
