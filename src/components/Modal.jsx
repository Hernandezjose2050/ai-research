import './Modal.css';

function Modal({ research, onClose }) {
  if (!research) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        
        <div className="modal-image">
          <img src={research.image} alt={research.title} />
          <span className="modal-category">{research.category}</span>
        </div>
        
        <div className="modal-body">
          <h2 className="modal-title">{research.title}</h2>
          
          <div className="modal-meta">
            <span>👤 {research.author}</span>
            <span>📅 {research.date}</span>
            <span>⏱️ {research.readTime} lectura</span>
          </div>
          
          <div className="modal-text">
            {research.fullContent.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return <h3 key={index}>{paragraph.replace('## ', '')}</h3>;
              }
              if (paragraph.startsWith('- **')) {
                return (
                  <ul key={index}>
                    {paragraph.split('\n').map((item, i) => (
                      <li key={i}>{item.replace('- ', '').replace(/\*\*/g, '')}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={index}>{paragraph}</p>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
