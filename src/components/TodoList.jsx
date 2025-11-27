import { useState, useEffect } from 'preact/hooks';
import api from '../services/api';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';
import FilterButtons from './FilterButtons';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await api.getTodos();
      setTodos(data['member'] || []);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des tâches');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (todo) => {
    const newTodo = await api.createTodo(todo);
    setTodos([newTodo, ...todos]);
  };

  const handleToggle = async (id, completed) => {
    await api.toggleTodo(id, completed);
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed } : todo
    ));
  };

  const handleDelete = async (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      await api.deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  const handleUpdate = async (id, updatedTodo) => {
    const updated = await api.updateTodo(id, updatedTodo);
    setTodos(todos.map(todo => todo.id === id ? updated : todo));
  };

  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();
  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="todo-list-container">
      <div className="stats d-flex justify-content-around mb-3">
        <div className='btn btn-secondary position-relative'>Total
          <span className="position-absolute top-0 start-100 translate-middle badge text-bg-secondary rounded-pill bg-dark">{stats.total}</span></div>
        <div className='btn btn-secondary position-relative'>Actives
          <span className="position-absolute top-0 start-100 translate-middle badge text-bg-secondary rounded-pill bg-danger">{stats.active}</span>
        </div>
        <div className='btn btn-secondary position-relative'>
          Terminées
          <span className="position-absolute top-0 start-100 translate-middle badge text-bg-secondary rounded-pill bg-success">{stats.completed}</span>
        </div>
      </div>

      <TodoForm onAdd={handleAdd} />
      
      <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

      <div className="todos">
        {filteredTodos.length === 0 ? (
          <p className="empty-state text-center mt-5">
            {filter === 'all' 
              ? '📝 Aucune tâche. Ajoutez-en une !' 
              : 'Aucune tâche dans cette catégorie'}
          </p>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))
        )}
      </div>
    </div>
  );
}
