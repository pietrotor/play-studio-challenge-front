import { render } from '@testing-library/react';
import { Skeleton } from '../index';

describe('Skeleton', () => {
  it('renders correctly', () => {
    const { container } = render(<Skeleton />);

    const skeleton = container.firstChild as HTMLElement;
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveClass('skeleton');
  });

  it('applies custom className', () => {
    const { container } = render(<Skeleton className="custom-class" />);

    const skeleton = container.firstChild as HTMLElement;
    expect(skeleton).toHaveClass('skeleton');
    expect(skeleton).toHaveClass('custom-class');
  });

  it('passes through HTML attributes', () => {
    const { container } = render(
      <Skeleton data-testid="test-skeleton" style={{ width: '100px' }} />
    );

    const skeleton = container.firstChild as HTMLElement;
    expect(skeleton).toHaveAttribute('data-testid', 'test-skeleton');
    expect(skeleton).toHaveStyle('width: 100px');
  });

  it('matches snapshot', () => {
    const { container } = render(<Skeleton className="test-skeleton" />);
    expect(container.firstChild).toMatchSnapshot();
  });
});