import { useEffect, useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setCount(count + 1), 200);

    return () => clearTimeout(timer);
  }, [count]);

  return <div>{count}</div>;
};
