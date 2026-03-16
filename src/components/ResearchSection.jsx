import { useState } from 'react';
import ResearchCard from './ResearchCard';
import Modal from './Modal';
import researchData from '../data/researchData';
import './ResearchSection.css';

function ResearchSection() {
  const [selectedResearch, setSelectedResearch] = useState(null);

  return (
    <>
      <section className="research-section" id="investigaciones">
        <div className="section-header">
          <span className="section-badge">🔬 Investigación</span>
          <h2 className="section-title">Últimas Investigaciones</h2>
          <p className="section-subtitle">
            Descubre los avances más recientes en inteligencia artificial
          </p>
        </div>
        <div className="research-grid">
          {researchData.map((research) => (
            <ResearchCard 
              key={research.id} 
              research={research} 
              onClick={setSelectedResearch}
            />
          ))}
        </div>
      </section>
      
      {selectedResearch && (
        <Modal 
          research={selectedResearch} 
          onClose={() => setSelectedResearch(null)} 
        />
      )}
    </>
  );
}

export default ResearchSection;
