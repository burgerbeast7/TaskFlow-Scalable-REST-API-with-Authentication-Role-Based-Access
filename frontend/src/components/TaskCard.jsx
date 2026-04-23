import { Edit2, Trash2, User, Calendar } from 'lucide-react';

/**
 * TaskCard — displays a single task with actions.
 */
export default function TaskCard({ task, onEdit, onDelete, showUser }) {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const statusLabel = (status) => {
    return status.replace('_', ' ');
  };

  return (
    <div className="task-card" id={`task-${task.id}`}>
      <div className="task-body">
        <div className="task-title">{task.title}</div>
        {task.description && (
          <div className="task-description">{task.description}</div>
        )}
        <div className="task-meta">
          <span className={`badge badge-${task.status}`}>
            {statusLabel(task.status)}
          </span>
          {showUser && task.user && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <User size={12} />
              {task.user.name}
            </span>
          )}
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Calendar size={12} />
            {formatDate(task.createdAt)}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => onEdit(task)}
          title="Edit task"
          id={`edit-task-${task.id}`}
        >
          <Edit2 size={16} />
        </button>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => onDelete(task)}
          title="Delete task"
          id={`delete-task-${task.id}`}
          style={{ color: 'var(--danger)' }}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
