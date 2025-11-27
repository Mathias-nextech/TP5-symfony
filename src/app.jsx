import TodoList from './components/TodoList';

export function App() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-8 mx-auto mt-5 border-top border-start border-end rounded-top">
          <header className="app-header text-center ">
            <h1 className='border-bottom'>Ma Todo List</h1>
            <p>Gères tes tâches efficacement !</p>
          </header>
        </div>
      </div>

      <div className="row">
        <div className="col-8 mx-auto border-start border-end">
          <main className="app-main">
            <TodoList />
          </main>
        </div>
      </div>

      <div className="row">
        <div className="col-8 mx-auto border-start border-end border-bottom rounded-bottom">
          <footer className="app-footer mt-5">
            <p className='text-center'>Fait avec Preact & Symfony API Platform</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
