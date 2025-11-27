import { useState } from 'preact/hooks';

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (title.trim().length < 3) {
      setError('Le titre doit contenir au moins 3 caractères');
      return;
    }

    try {
      await onAdd({
        title: title.trim(),
        description: description.trim() || null,
        dueDate: dueDate || null,
        completed: false,
      });

      setTitle('');
      setDescription('');
      setDueDate('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="form-group mb-3">
        <input
          type="text"
          placeholder="Titre de la tâche *"
          value={title}
          onInput={(e) => setTitle(e.target.value)}
          className="form-control"
          required
        />
      </div>

      <div className="form-group mb-3">
        <textarea
          placeholder="Description (optionnelle)"
          value={description}
          onInput={(e) => setDescription(e.target.value)}
          className="form-control"
          rows="3"
        />
      </div>

      <div className="form-group mb-3">
        <input
          type="date"
          value={dueDate}
          onInput={(e) => setDueDate(e.target.value)}
          className="form-control"
        />
      </div>

      <div className="d-grid gap-2">
        <button type="submit" className="btn btn-primary">
          <span className="bi bi-plus"></span>
          Ajouter
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
    </form>
  );
}
