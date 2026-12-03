import { useState } from 'react';
import List from './components/List';
import Details from './components/Details';
import './App.css';

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="app">
      <aside className="app__list">
        <List selectedUser={selectedUser} onSelect={setSelectedUser} />
      </aside>
      <main className="app__details">
        <Details info={selectedUser} />
      </main>
    </div>
  );
}

export default App;
