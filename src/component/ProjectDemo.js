import React, { useState, useEffect } from 'react';
import { Play, Code, ExternalLink } from 'lucide-react';

const ProjectDemo = ({ project, setSelectedProject }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState({ cpu: 0, memory: 0, network: 0 });

  const projectStyles = {
    projectCard: {
      backgroundColor: '#1f2937',
      borderRadius: '12px',
      padding: '1.5rem',
      border: '1px solid rgba(59, 130, 246, 0.1)'
    },
    projectHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between'
    },
    projectControls: {
      display: 'flex',
      gap: '0.5rem'
    },
    controlButton: {
      padding: '0.5rem',
      borderRadius: '6px',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    playButton: { backgroundColor: '#16a34a' },
    stopButton: { backgroundColor: '#dc2626' },
    codeButton: { backgroundColor: '#7c3aed' },
    externalButton: { backgroundColor: '#374151' },
    metricsDisplay: {
      marginTop: '1rem',
      backgroundColor: '#111827',
      padding: '0.75rem',
      borderRadius: '6px',
      border: '1px solid rgba(34, 197, 94, 0.2)'
    },
    metricsRow: {
      display: 'flex',
      gap: '1rem'
    },
    codeDisplay: {
      marginTop: '1rem',
      backgroundColor: '#000',
      color: '#22c55e',
      padding: '0.75rem',
      borderRadius: '6px',
      overflow: 'auto',
      maxHeight: '240px',
      fontSize: '0.875rem',
      fontFamily: 'monospace'
    }
  };

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setLiveMetrics({
          cpu: Math.floor(Math.random() * 30) + 70,
          memory: Math.floor(Math.random() * 20) + 60,
          network: Math.floor(Math.random() * 40) + 50
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div style={projectStyles.projectCard}>
      <div style={projectStyles.projectHeader}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'white' }}>
            {project?.title || 'Project'}
          </h3>
          <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
            {project?.year} • {project?.category?.toUpperCase() || 'N/A'}
          </p>
        </div>

        <div style={projectStyles.projectControls}>
          <button 
            onClick={() => setIsPlaying(!isPlaying)} 
            style={{
              ...projectStyles.controlButton,
              ...(isPlaying ? projectStyles.stopButton : projectStyles.playButton)
            }}
          >
            {isPlaying ? '⏸' : <Play size={16} color="white" />}
          </button>
          <button 
            onClick={() => setShowCode(!showCode)} 
            style={{...projectStyles.controlButton, ...projectStyles.codeButton}}
          >
            <Code size={16} color="white" />
          </button>
          <button 
            onClick={() => setSelectedProject(project)} 
            style={{...projectStyles.controlButton, ...projectStyles.externalButton}}
          >
            <ExternalLink size={16} color="white" />
          </button>
        </div>
      </div>

      <p style={{ color: '#d1d5db', marginTop: '1rem' }}>{project?.description}</p>

      {isPlaying && (
        <div style={projectStyles.metricsDisplay}>
          <div style={projectStyles.metricsRow}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>CPU</div>
              <div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
                {liveMetrics.cpu}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>MEM</div>
              <div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
                {liveMetrics.memory}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>NET</div>
              <div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
                {liveMetrics.network} kb/s
              </div>
            </div>
          </div>
        </div>
      )}

      {showCode && project?.codeSnippet && (
        <pre style={projectStyles.codeDisplay}>
          <code>{project.codeSnippet}</code>
        </pre>
      )}
    </div>
  );
};

export default ProjectDemo;