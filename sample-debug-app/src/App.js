import React, { useState } from 'react';
import Counter from './Counter';
import Profile from './Profile';

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: 'John', age: 25 });

  return (
    <div>
      <h1>Sample Debug App</h1>
      <Counter count={count} setCount={setCount} />
      <Profile user={user} />
    </div>
  );
}

export default App;
