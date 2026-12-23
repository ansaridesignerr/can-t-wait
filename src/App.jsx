import content from './content.js'

// Fixed pseudo-random positions, so the sky looks the same on every visit
const spread = (n, seed) => Array.from({ length: n }, (_, i) => ({
  left: `${(i * 61.8 + seed) % 100}%`,
  top: `${(i * 37.3 + seed * 3) % 100}%`,
  animationDelay: `${-(i % 9) * 0.7}s`,
  '--s': `${2 + (i % 3)}px`,
}))

export default function App() {
  return (
    <main className="sky">
      <div aria-hidden="true">
        {spread(90, 7).map((s, i) => <i key={i} className="star" style={s} />)}
        <b className="shoot" /><b className="shoot two" />
      </div>
      <div aria-hidden="true">
        <div className="clouds" />
      </div>
      <p className="wish">{content.wish}</p>
      <h1>{content.title}</h1>
      <img className="flyer" src={content.plane} alt="Airplane towing a teddy bear banner: 2 days 1 night left" />
    </main>
  )
}
