import FeatureShowcase from './FeatureShowcase';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <div className="placeholder-section" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5' }}>
        <h1 style={{textAlign: "center"}}>Scroll Down to See the Feature Showcase</h1>
      </div>
      
      <FeatureShowcase />

      <div className="placeholder-section" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e9ebee' }}>
        <h1 style={{textAlign: "center"}}>You've scrolled past the showcase.</h1>
      </div>
    </div>
  );
}

export default App;