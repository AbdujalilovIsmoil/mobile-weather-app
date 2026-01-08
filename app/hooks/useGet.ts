import useDebounce from './useDebounce';
import { useEffect, useState } from 'react';
import { API_KEY, API_URL } from '../services/api';

const useGet = <T>() => {
  const [waitingValue, setWaitingValue] = useState<string>('Tashkent');
  const [data, setData] = useState<T | null>(null);
  const debounce = useDebounce({ value: waitingValue });

  const [status, setStatus] = useState({
    isError: false,
    isLoading: true,
  });

  useEffect(() => {
    setStatus({ ...status, isLoading: true });

    const fetchData = async () => {
      try {
        const request = await fetch(
          `${API_URL}/forecast?q=${debounce}&units=metric&appid=${API_KEY}`,
        );
        const response = await request.json();

        setData(response as T);

        setStatus({ isError: false, isLoading: false });
      } catch {
        setStatus({ isError: true, isLoading: false });
      } finally {
        setStatus({ ...status, isLoading: false });
      }
    };

    if (debounce) {
      fetchData();
    }

    console.log(waitingValue);
  }, [debounce]);

  return {
    ...status,
    data,
    setWaitingValue,
  };
};

export default useGet;
