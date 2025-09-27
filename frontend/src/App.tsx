import { useEffect, useState } from 'react';
import { Button } from './components/ui/button';

function App() {
  const [totalExpenses, setTotalExpenses] = useState();

  useEffect(() => {
    fetch('/api/expenses/total')
      .then((res) => res.json())
      .then((data) => setTotalExpenses(data.data.total));
  }, []);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <Button>Click me</Button>
      <p>{totalExpenses}</p>
    </div>
  );
}

export default App;
