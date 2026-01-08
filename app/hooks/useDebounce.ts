import { useEffect, useState } from 'react';

interface Props {
  value: string;
  delay?: number;
}

const useDebounce = ({ delay = 1000, value }: Props) => {
  const [debounceValue, setDebounceValue] = useState<string>(value);

  useEffect(() => {
    const timeOut = setTimeout(() => {
      setDebounceValue(value);
    }, delay);

    return () => clearTimeout(timeOut);
  }, [value, delay]);

  return debounceValue;
};

export default useDebounce;
