import type { ComponentType } from 'react';
import { LoadingSpinner } from '../components/LoadingSpinner';

export function withLoading<P extends object>(Component: ComponentType<P>) {
  function LoadingComponent({ isLoading, ...props }: P & { isLoading: boolean }) {
    if (isLoading) return <LoadingSpinner />;
    return <Component {...(props as P)} />;
  }

  LoadingComponent.displayName = `withLoading(${Component.displayName || Component.name || 'Component'})`;
  return LoadingComponent;
}
