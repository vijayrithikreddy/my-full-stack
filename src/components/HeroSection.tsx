import "./HeroSection.css";
import { FaSearch } from "react-icons/fa";

interface HeroSectionProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

function HeroSection({search,setSearch} : HeroSectionProps) {
  return (
    <section className="hero">

      <p className="hero-tag">🍽️ India's Favourite Food Delivery</p>

      <h1>
        Order the Best Food
        <br />
        Delivered in 10 Minutes
      </h1>

      <p className="hero-description">
        Freshly prepared meals from your favorite restaurants,
        delivered hot and fast to your doorstep.
      </p>

      <form className="search-box">
        <div className="search">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search for Pizza, Burger, Biryani..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">
            Search
          </button>
        </div>
      </form>

      <div className="popular-searches">
        <span>Popular:</span>

        <button>🍕 Pizza</button>
        <button>🍔 Burger</button>
        <button>🍗 Biryani</button>
        <button>🍜 Noodles</button>
        <button>🥙 Shawarma</button>
      </div>

    </section>
  );
}

export default HeroSection;