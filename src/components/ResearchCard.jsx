import './ResearchCard.css';

function ResearchCard({ research, onClick }) {
  return (
    <article className="research-card" onClick={() => onClick(research)}>
      <div className="card-image">
        <img src={research.image} alt={research.title} />
        <span className="card-category">{research.category}</span>
      </div>
      <div className="card-content">
        <h3 className="card-title">{research.title}</h3>
        <p className="card-summary">{research.summary}</p>
        <div className="card-footer">
          <div className="card-meta">
            <span className="card-author">👤 {research.author}</span>
            <span className="card-date">{research.date}</span>
          </div>
          <span className="card-read-more">
            Leer más →
          </span>
        </div>
      </div>
    </article>
  );
}

export default ResearchCard;
