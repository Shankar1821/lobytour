import "./App.css";

function App() {
  return (
    <div>
      <header className="header">
        <h1>Dave Creations Hardware Store</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Your One-Stop Hardware Shop</h2>
        <p>Quality Tools & Hardware Products</p>
      </section>

      <section className="products" id="products">
        <div className="card">
          <h3>Hand Tools</h3>
          <p>Hammer, Pliers, Screwdrivers</p>
        </div>

        <div className="card">
          <h3>Power Tools</h3>
          <p>Drill Machine, Grinder, Cutter</p>
        </div>

        <div className="card">
          <h3>Fasteners</h3>
          <p>Nuts, Bolts, Screws, Washers</p>
        </div>

        <div className="card">
          <h3>Door Hardware</h3>
          <p>Locks, Hinges, Handles</p>
        </div>
      </section>

      <footer className="footer">
        <h3>Contact Us</h3>
        <p>📞 +91 7893890687</p>
        <p>✉️ asankarnaik9211.com</p>
      </footer>
    </div>
  );
}

export default App;