import { Brain, Server, LineChart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../common/SectionHeader';
import './CapabilitiesSection.css';

export default function CapabilitiesSection() {
  const capabilities = [
    {
      icon: <Brain size={32} className="capability-icon text-cyan" />,
      title: 'AI & Machine Learning',
      description:
        'Building production-grade classification, regression, and predictive models. Experienced in handling severe real-world data imbalance, training neural nets, and architecting RAG-based systems.',
      skills: ['Scikit-learn', 'TensorFlow', 'LLMs & RAG', 'Classification', 'Predictive Modeling'],
    },
    {
      icon: <Server size={32} className="capability-icon text-teal" />,
      title: 'Backend Engineering',
      description:
        'Developing scalable, asynchronous web APIs using Python (FastAPI) and high-concurrency systems in Core Java. Strict adherence to SOLID principles, design patterns, and clean layered architectures.',
      skills: ['FastAPI', 'Java Concurrency', 'REST APIs', 'JWT Auth', 'Design Patterns'],
    },
    {
      icon: <LineChart size={32} className="capability-icon text-indigo" />,
      title: 'Data Analytics & Pipelines',
      description:
        'Designing data transformation pipelines with Pandas, NumPy, and SQL. Transforming raw transactional data into actionable business intelligence through ARIMA forecasting and interactive dashboards.',
      skills: ['Pandas / NumPy', 'SQL Analytics', 'Power BI', 'ARIMA Forecasting', 'RFM Analysis'],
    },
  ];

  return (
    <section className="section" id="capabilities">
      <SectionHeader
        tag="Engineering Focus"
        title="Core"
        highlight="Expertise"
        subtitle="Specialized engineering disciplines focusing on intelligent, resilient, and performant systems."
      />

      <div className="grid-3">
        {capabilities.map((item, idx) => (
          <div key={idx} className="capability-card glass-card">
            <div className="capability-icon-wrapper">{item.icon}</div>
            <h3 className="capability-title">{item.title}</h3>
            <p className="capability-desc">{item.description}</p>
            <div className="capability-tags">
              {item.skills.map((skill, sIdx) => (
                <span key={sIdx} className="badge-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="capabilities-footer">
        <Link to="/skills" className="btn-secondary">
          <span>Explore Detailed Skills & Stack</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
