import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [steps, setSteps] = useState(0);
  const [goal, setGoal] = useState(10000);
  const [history, setHistory] = useState([
    { date: '2024-01-15', steps: 8500, goal: 10000 },
    { date: '2024-01-14', steps: 12000, goal: 10000 },
    { date: '2024-01-13', steps: 6500, goal: 10000 },
    { date: '2024-01-12', steps: 9800, goal: 10000 },
    { date: '2024-01-11', steps: 11200, goal: 10000 },
    { date: '2024-01-10', steps: 7800, goal: 10000 },
    { date: '2024-01-09', steps: 10500, goal: 10000 },
  ]);

  const progress = Math.min((steps / goal) * 100, 100);

  // Simulate step counter (in real app, use pedometer API or device sensors)
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate occasional step updates
      if (Math.random() > 0.7) {
        setSteps(prev => Math.min(prev + Math.floor(Math.random() * 100), 20000));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleUpdateSteps = () => {
    const newSteps = Math.floor(Math.random() * 15000);
    setSteps(newSteps);
  };

  const handleSaveGoal = (newGoal) => {
    setGoal(newGoal);
    setCurrentView('home');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Step Tracker</h1>
        <p>Cross-Platform Fitness App</p>
      </header>

      <main className="main-content">
        {currentView === 'home' && (
          <HomeView
            steps={steps}
            goal={goal}
            progress={progress}
            onUpdateSteps={handleUpdateSteps}
            onViewHistory={() => setCurrentView('history')}
            onSettings={() => setCurrentView('settings')}
          />
        )}

        {currentView === 'history' && (
          <HistoryView
            history={history}
            onBack={() => setCurrentView('home')}
          />
        )}

        {currentView === 'settings' && (
          <SettingsView
            currentGoal={goal}
            onSave={handleSaveGoal}
            onCancel={() => setCurrentView('home')}
          />
        )}
      </main>

      <footer className="footer">
        <p>© 2024 Step Tracker App | Android • iOS • Web</p>
      </footer>
    </div>
  );
}

function HomeView({ steps, goal, progress, onUpdateSteps, onViewHistory, onSettings }) {
  return (
    <div className="view home-view">
      <div className="step-card">
        <h2>Today's Steps</h2>
        <div className="steps-count">{steps.toLocaleString()}</div>
        <p className="goal-label">Goal: {goal.toLocaleString()} steps</p>
        
        <div className="progress-container">
          <div 
            className="progress-bar" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="progress-text">{Math.round(progress)}% of daily goal</p>
      </div>

      <div className="button-group">
        <button className="btn btn-primary" onClick={onUpdateSteps}>
          🔄 Update Steps
        </button>
        <button className="btn btn-secondary" onClick={onViewHistory}>
          📊 View History
        </button>
        <button className="btn btn-accent" onClick={onSettings}>
          ⚙️ Settings
        </button>
      </div>
    </div>
  );
}

function HistoryView({ history, onBack }) {
  return (
    <div className="view history-view">
      <div className="view-header">
        <button className="btn btn-back" onClick={onBack}>← Back</button>
        <h2>Step History</h2>
      </div>

      <div className="history-list">
        {history.map((item, index) => {
          const achieved = item.steps >= item.goal;
          return (
            <div 
              key={index} 
              className={`history-item ${achieved ? 'achieved' : ''}`}
            >
              <div className="history-date">{item.date}</div>
              <div className="history-steps">{item.steps.toLocaleString()} steps</div>
              <div className={`history-status ${achieved ? 'achieved-text' : ''}`}>
                {achieved ? '✓ Goal Achieved' : '○ Goal Not Met'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SettingsView({ currentGoal, onSave, onCancel }) {
  const [selectedGoal, setSelectedGoal] = useState(currentGoal);
  const goalOptions = [5000, 7500, 10000, 12500, 15000];

  return (
    <div className="view settings-view">
      <div className="view-header">
        <h2>Settings</h2>
      </div>

      <div className="setting-card">
        <h3>Daily Step Goal</h3>
        <div className="goal-selector">
          {goalOptions.map((goalValue) => (
            <button
              key={goalValue}
              className={`goal-option ${selectedGoal === goalValue ? 'selected' : ''}`}
              onClick={() => setSelectedGoal(goalValue)}
            >
              {goalValue.toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      <div className="button-group">
        <button className="btn btn-success" onClick={() => onSave(selectedGoal)}>
          ✓ Save & Go Back
        </button>
        <button className="btn btn-outline" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default App;
