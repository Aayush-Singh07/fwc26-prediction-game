import React, { useState } from 'react';
import type { Group, GroupPredictions } from '../types';
import { GroupCard } from './GroupCard';

interface GroupStageProps {
  groups: Group[];
  predictions: GroupPredictions;
  onPredictionChange: (groupId: string, ranks: string[]) => void;
  onNext: () => void;
}

export const GroupStage: React.FC<GroupStageProps> = ({
  groups,
  predictions,
  onPredictionChange,
  onNext
}) => {
  const [activeGroupId, setActiveGroupId] = useState('A');

  const activeGroupIndex = groups.findIndex(g => g.id === activeGroupId);
  const activeGroup = groups[activeGroupIndex];

  // Check if a group is fully predicted (has 1st, 2nd, 3rd slots filled)
  const isGroupCompleted = (groupId: string) => {
    const pred = predictions[groupId];
    return pred && pred.slice(0, 3).every(id => id !== '');
  };

  // Count total completed groups
  const completedCount = groups.filter(g => isGroupCompleted(g.id)).length;
  const allGroupsCompleted = completedCount === groups.length;

  const handleGroupPredictionChange = (groupId: string, ranks: string[]) => {
    onPredictionChange(groupId, ranks);
    
    // If this active group is now complete, auto-switch to the next group
    const isComplete = ranks.slice(0, 3).every(id => id !== '');
    if (isComplete) {
      setTimeout(() => {
        const nextIndex = groups.findIndex(g => g.id === groupId) + 1;
        if (nextIndex < groups.length) {
          setActiveGroupId(groups[nextIndex].id);
        }
      }, 400); // 400ms delay so the user sees the position click registered
    }
  };

  return (
    <div className="group-stage-layout fade-in">
      {/* Group Selector Dropdown Container */}
      <div className="group-select-container glass-card">
        <label htmlFor="group-select" className="group-select-label">
          Choose Group
        </label>
        <div className="group-select-row">
          <select
            id="group-select"
            className="group-select-dropdown"
            value={activeGroupId}
            onChange={(e) => setActiveGroupId(e.target.value)}
          >
            {groups.map(g => {
              const completed = isGroupCompleted(g.id);
              return (
                <option key={g.id} value={g.id}>
                  {g.name} {completed ? '(✓)' : '(●)'}
                </option>
              );
            })}
          </select>
          <span className="group-select-count">
            {completedCount}/12 Completed
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
        <GroupCard
          group={activeGroup}
          prediction={predictions[activeGroupId] || ['', '', '', '']}
          onChange={(ranks) => handleGroupPredictionChange(activeGroupId, ranks)}
        />

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '0.5rem' }}>
          {allGroupsCompleted ? (
            <button 
              className="btn btn-primary" 
              onClick={onNext}
              style={{
                padding: '0.85rem 3rem',
                fontSize: '1.05rem',
                fontWeight: 'bold',
              }}
            >
              CONFIRM GROUP STAGE
            </button>
          ) : (
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              Predict all 12 groups to proceed.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupStage;

