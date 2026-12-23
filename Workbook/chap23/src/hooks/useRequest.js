import { useRef, useState } from 'react';

export function useRequest() {
  const inFlight = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function run(action, successMessage = '') {
    if (inFlight.current) return null;
    inFlight.current = true;
    setBusy(true);
    setError('');
    setSuccess('');

    try {
      const result = await action();
      if (successMessage) setSuccess(successMessage);
      return result;
    } catch (err) {
      setError(err.message || 'Request failed.');
      return null;
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return { busy, error, success, setError, setSuccess, run };
}
