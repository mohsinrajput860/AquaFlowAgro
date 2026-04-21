import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Droplets, Info, ArrowLeft, Cpu } from 'lucide-react';
import './MapDiagram.css';

export default function MapDiagram({ isFlowActive }) {
  const navigate = useNavigate();

  return (
    <div className="diagram-page animate-fade-in">
      <div className="diagram-header">
        <button onClick={() => navigate('/dashboard')} className="btn-secondary back-btn">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2>System Architecture Diagram</h2>
          <p>Live matching of physical PVC pipe model and farm topology</p>
        </div>
      </div>

      <div className="layout-board">
        <div className="status-legend">
          <div className="legend-item">
            <span className={`status-dot ${isFlowActive ? 'active' : ''}`}></span>
            {isFlowActive ? "Water Flowing" : "System Idle"}
          </div>
        </div>

        <div className="pipe-network">
          {/* Reservoir */}
          <div className="sys-node sys-reservoir">
            <div className="water-level-fill"></div>
            <h3>Reservoir</h3>
            <span>Main Water Source</span>
          </div>

          {/* Vertical Main Trunk 1 */}
          <div className="pvc-pipe vert-pipe trunk-1">
            <div className={`water-flow down ${isFlowActive ? 'active' : ''}`}></div>
          </div>

          {/* Junction Patch 1 (Trunk to Branch Right) */}
          <div className="junction-patch jp-1"></div>

          {/* Right Branch to Farm 2 */}
          <div className="pvc-pipe horiz-pipe branch-right">
            <div className={`water-flow right ${isFlowActive ? 'active' : ''}`}></div>
            {/* Gate 2 */}
            <div className="gate-box gate-2">
              <div className="gate-marker"></div>
              <div className="gate-info">
                <h4>Gate 2 (Auto)</h4>
                <p>DC Motor, L298N<br/>Ultra Sonic Sensor</p>
              </div>
            </div>
          </div>

          {/* Junction Patch 2 (Branch Right to Turn Down) */}
          <div className="junction-patch jp-2"></div>

          {/* Turn Down to Farm 2 */}
          <div className="pvc-pipe vert-pipe turn-right-down">
            <div className={`water-flow down ${isFlowActive ? 'active' : ''}`}></div>
          </div>

          {/* Farm 2 */}
          <div className="sys-node sys-farm farm-2">
            <Droplets size={24} color="#0ea5e9" opacity={isFlowActive ? 1 : 0.3} />
            <h3>Farm 2</h3>
          </div>

          {/* Vertical Main Trunk 2 */}
          <div className="pvc-pipe vert-pipe trunk-2">
            <div className={`water-flow down ${isFlowActive ? 'active' : ''}`}></div>
          </div>

          {/* Junction Patch 3 (Trunk to Branch Left) */}
          <div className="junction-patch jp-3"></div>

          {/* Left Branch to Farm 1 */}
          <div className="pvc-pipe horiz-pipe branch-left">
            <div className={`water-flow left ${isFlowActive ? 'active' : ''}`}></div>
            {/* Gate 1 */}
            <div className="gate-box gate-1">
              <div className="gate-marker manual-marker"></div>
              <div className="gate-info manual">
                <h4>1 Gate (Manual)</h4>
                <p>Manual Valve</p>
              </div>
            </div>
          </div>

          {/* Farm 1 */}
          <div className="sys-node sys-farm farm-1">
            <Droplets size={24} color="#0ea5e9" opacity={isFlowActive ? 1 : 0.3} />
            <h3>Farm 1</h3>
          </div>

          {/* Vertical Main Trunk 3 */}
          <div className="pvc-pipe vert-pipe trunk-3">
            <div className={`water-flow down ${isFlowActive ? 'active' : ''}`}></div>
            {/* Gate 3 */}
            <div className="gate-box gate-3">
              <div className="gate-marker"></div>
              <div className="gate-info">
                <h4>3 Gate (Auto)</h4>
                <p>DC Motor, L298N<br/>Ultra Sonic Sensor<br/>Water Level</p>
              </div>
            </div>
          </div>

          {/* Junction Patch 4 (Trunk to Farm 3) */}
          <div className="junction-patch jp-4"></div>

          {/* Farm 3 */}
          <div className="sys-node sys-farm farm-3">
            <Droplets size={24} color="#0ea5e9" opacity={isFlowActive ? 1 : 0.3} />
            <h3>Farm 3</h3>
          </div>

        </div>
      </div>
    </div>
  );
}
