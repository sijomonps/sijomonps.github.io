import { FiArrowUpRight } from 'react-icons/fi';
import { Planet, WorkspaceArt } from './Orbit';

export default function PersonalAreaHome({
  onSelectSection,
}: {
  onSelectSection: (section: 'todo' | 'finance') => void;
}) {
  return (
    <div className="home-view">
      <div className="welcome">
        <div>
          <p>
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <h1>
            Welcome back,
            <br />
            <em>Sijomon.</em>
          </h1>
        </div>
        <Planet />
      </div>
      <div className="workspaces">
        {(['todo', 'finance'] as const).map((section) => (
          <button key={section} data-tool={section} onClick={() => onSelectSection(section)}>
            <span>
              {section === 'todo' ? 'To-do' : 'Finance'}
              <FiArrowUpRight />
            </span>
            <small>{section === 'todo' ? 'Organise your tasks' : 'Track your money'}</small>
            <WorkspaceArt finance={section === 'finance'} />
          </button>
        ))}
      </div>
    </div>
  );
}
