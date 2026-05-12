import retroImg from '../assets/image-retro-pcs.jpg';
import topLaptopsImg from '../assets/image-top-laptops.jpg';
import gamingImg from '../assets/image-gaming-growth.jpg';

export default function Cards() {
  return (
    <section className="cards-container">
      <div className="card">
        <img src={retroImg} alt="Retro PCs" />
        <div className="card-content">
          <span className="card-number">01</span>
          <h3 className="card-title">Reviving Retro PCs</h3>
          <p className="card-desc">What happens when old PCs are given modern upgrades?</p>
        </div>
      </div>

      <div className="card">
        <img src={topLaptopsImg} alt="Top Laptops" />
        <div className="card-content">
          <span className="card-number">02</span>
          <h3 className="card-title">Top 10 Laptops of 2022</h3>
          <p className="card-desc">Our best picks for various needs and budgets.</p>
        </div>
      </div>

      <div className="card">
        <img src={gamingImg} alt="Gaming Growth" />
        <div className="card-content">
          <span className="card-number">03</span>
          <h3 className="card-title">The Growth of Gaming</h3>
          <p className="card-desc">How the pandemic has sparked fresh opportunities.</p>
        </div>
      </div>
    </section>
  );
}