import { useEffect, useState } from 'react';

export type RequestState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T };

export function useRequest<T>(request: () => Promise<T>) {
  const [state, setState] = useState<RequestState<T>>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    request().then(
      (data) => {
        if (!ignore) setState({ status: 'ready', data });
      },
      (error: unknown) => {
        if (!ignore) {
          setState({ status: 'error', message: error instanceof Error ? error.message : 'Something went wrong.' });
        }
      },
    );
    return () => { ignore = true; };
  }, [request, attempt]);

  function retry() {
    setState({ status: 'loading' });
    setAttempt((previous) => previous + 1);
  }

  return { state, retry };
}
