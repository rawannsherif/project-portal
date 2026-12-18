import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withLoading } from '../hoc/withLoading';

function Example(props: { message: string }) {
  return <p>{props.message}: {Object.hasOwn(props, 'isLoading') ? 'unexpected prop' : 'clean props'}</p>;
}
const WrappedExample = withLoading(Example);

describe('withLoading', () => {
  it('shows the loading indicator and does not mount the component until ready', () => {
    const { rerender } = render(<WrappedExample isLoading message="Ready" />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading...');
    expect(screen.queryByText(/Ready:/)).not.toBeInTheDocument();
    rerender(<WrappedExample isLoading={false} message="Ready" />);
    expect(screen.getByText('Ready: clean props')).toBeInTheDocument();
  });
});
