import TodoList from './components/TodoList';
import Calculator from './components/Calculator';
import SearchFilter from './components/SearchFilter';

function App() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Exercise 11: React Component</h1>
      <hr />
      
      <section style={{ marginBottom: '50px' }}>
        <h3>Exercise 1: To-do List</h3>
        <TodoList />
      </section>
      
      <hr />
      
      <section style={{ marginBottom: '50px' }}>
        <h3>Exercise 2: Basic Calculator</h3>
        <Calculator />
      </section>
      
      <hr />
      
      <section style={{ marginBottom: '50px' }}>
        <h3>Exercise 3: Search Filter</h3>
        <SearchFilter />
      </section>
    </div>
  );
}

export default App;