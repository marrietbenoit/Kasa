import { Link } from 'react-router-dom'
import '../styles/Card.css'

// Display cover image taken from props
function Card({ logement, index }) {
    // Build responsive image paths using the accommodation ID
  const base = import.meta.env.BASE_URL
  const cover480 = `${base}images/covers/480/${logement.id}.webp`
  const cover800 = `${base}images/covers/800/${logement.id}.webp`
  return (
    <Link
      to={`/logement/${logement.id}`}
      className="card-link"
    >
      <article className="card">
     {/* Prioritise the first image and lazy-load cards below the first row */}
<img
  className="card__image"
  src={cover800}
  srcSet={`${cover480} 480w, ${cover800} 800w`}
  sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 1024px) calc((100vw - 100px) / 2), 374px"
  alt={logement.title}
  loading={index === 0 ? 'eager' : 'lazy'}
  fetchPriority={index === 0 ? 'high' : 'auto'}
/>
        <div className="card__overlay">
          <h2 className="card__title">{logement.title}</h2>
        </div>
      </article>
    </Link>
  )
}

export default Card