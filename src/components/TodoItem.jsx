import { useState } from 'preact/hooks';

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  };

  const handleSave = async () => {
    if (editTitle.trim().length < 3) {
      alert('Le titre doit contenir au moins 3 caractères');
      return;
    }

    await onUpdate(todo.id, {
      ...todo,
      title: editTitle.trim(),
      description: editDescription.trim() || null,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <input
          type="text"
          value={editTitle}
          onInput={(e) => setEditTitle(e.target.value)}
          className="edit-input"
        />
        <textarea
          value={editDescription}
          onInput={(e) => setEditDescription(e.target.value)}
          className="edit-input"
          rows="2"
        />
        <div className="todo-actions">
          <button onClick={handleSave} className="btn btn-success">✓ Sauver</button>
          <button onClick={handleCancel} className="btn btn-secondary">✗ Annuler</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item d-flex ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, !todo.completed)}
          className="todo-checkbox"
          title='Completed ?'
        />
        
        <div className="todo-text">
          <h3 className="todo-title">{todo.title}</h3>
          {todo.description && (
            <p className="todo-description">{todo.description}</p>
          )}
          <div className="todo-meta">
            {todo.dueDate && (
              <span className="due-date">📅 {formatDate(todo.dueDate)}</span>
            )}
            <span className="created-date">
              Créé le {formatDate(todo.createdAt)}
            </span>
          </div>
        </div>
      </div>

      <div className="todo-actions">
        <button 
          onClick={() => setIsEditing(true)} 
          className="btn btn-edit btn-warning"
          title="Modifier"
        >
          <span className="bi bi-pen"></span>
        </button>
        <button 
          onClick={() => onDelete(todo.id)} 
          className="btn btn-delete btn-danger"
          title="Supprimer"
        >
          <span className="bi bi-trash"></span>
        </button>
      </div>
    </div>
  );
}
