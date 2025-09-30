import { useEffect, useState } from 'react';
import { fetchExchangeRate } from '@/lib/exchangeRate';

const useExchangeRates = (base: 'JPY' | 'EUR') => {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const res = await fetchExchangeRate(base);
        if (active) setRate(res);
      } catch (err) {
        if (active) setError(err as Error);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    const interval = setInterval(load, 5 * 60 * 1000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [base]);

  return { rate, loading, error };
};

export { useExchangeRates };
