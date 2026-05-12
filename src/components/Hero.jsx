import web3Mobile from '../assets/image-web-3-mobile.jpg';
import web3Desktop from '../assets/image-web-3-desktop.jpg';

export default function Hero() {
  return (
    <main className="hero">
      <div className="hero-main">
        <picture className="hero-img">
          <source media="(min-width: 1024px)" srcSet={web3Desktop} />
          <img src={web3Mobile} alt="Web 3.0" />
        </picture>

        <div className="hero-content">
          <h1 className="hero-title">The Bright Future of Web 3.0?</h1>
          <div className="hero-text">
            <p>We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?</p>
            <button className="hero-btn">READ MORE</button>
          </div>
        </div>
      </div>

      <aside className="sidebar">
        <h2>New</h2>
        <div className="sidebar-articles">
          <article className="sidebar-article">
            <h3>Hydrogen VS Electric Cars</h3>
            <p>Will hydrogen-fueled cars ever catch up to EVs?</p>
          </article>
          <article className="sidebar-article">
            <h3>The Downsides of AI Artistry</h3>
            <p>What are the possible adverse effects of on-demand AI image generation?</p>
          </article>
          <article className="sidebar-article">
            <h3>Is VC Funding Drying Up?</h3>
            <p>Private funding by VC firms is down 50% YOY. We take a look at what that means.</p>
          </article>
        </div>
      </aside>
    </main>
  );
}