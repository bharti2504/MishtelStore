import "./Home.css";
import Categories from "./Categories";
import Contact from "./Contact";
function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-left">
          <button className="new">New Arrivals 2026</button>
          <h1 className="hero-title">
            Shop Smarter,
            <br />
            <span className="highlight">Live Better.</span>
          </h1>

          <p>
            Discover our curated collection of premium gadgets, electronics, and
            daily essentials with unbeatable prices and lightning-fast delivery.
          </p>

          <div className="btn-group">
            <button className="shop-btn">
              Shop Now
              <span className="arrow"> →</span>
            </button>

            <button className="learn-btn">Learn More</button>
          </div>
        </div>

        <div className="hero-right">
          <div className="image-card">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
              alt="Smart Watch product"
            />
          </div>
        </div>
      </section>
      <section>
        <Categories />
        <Contact/>
      </section>
     
    </div>
  );
}

export default Home;
