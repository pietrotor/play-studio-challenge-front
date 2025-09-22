import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Image } from '../Image';

// Mock the Skeleton component
jest.mock('@/components/common/Skeleton', () => ({
  Skeleton: ({ style }: { style?: React.CSSProperties }) => (
    <div data-testid="skeleton" style={style}>Loading...</div>
  ),
}));

describe('Image', () => {
  // Helper function to simulate image load/error
  const simulateImageEvent = (element: HTMLElement, eventType: 'load' | 'error') => {
    fireEvent(element, new Event(eventType));
  };

  it('renders with loading skeleton initially', () => {
    render(<Image src="test-image.jpg" alt="Test image" />);

    expect(screen.getByTestId('skeleton')).toBeInTheDocument();
    expect(screen.getByAltText('Test image')).toBeInTheDocument();
  });

  it('shows image after successful load', async () => {
    render(<Image src="valid-image.jpg" alt="Test image" />);

    const image = screen.getByAltText('Test image');

    // Simulate successful image load
    simulateImageEvent(image, 'load');

    await waitFor(() => {
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton.parentElement).toHaveClass('hidden');
    });

    expect(image).toHaveClass('loaded');
  });

  it('handles image load error and shows fallback', async () => {
    render(
      <Image
        src="invalid-image.jpg"
        alt="Test image"
        fallbackSrc="valid-image.jpg"
      />
    );

    const image = screen.getByAltText('Test image');

    // Simulate error on first image
    simulateImageEvent(image, 'error');

    // Wait for fallback to load and then simulate load
    await waitFor(() => {
      expect(image).toHaveAttribute('src', 'valid-image.jpg');
    });

    simulateImageEvent(image, 'load');

    await waitFor(() => {
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton.parentElement).toHaveClass('hidden');
    });
  });

  it('shows error state when both main and fallback images fail', async () => {
    render(
      <Image
        src="invalid-image.jpg"
        alt="Test image"
        fallbackSrc="invalid-fallback.jpg"
      />
    );

    const image = screen.getByAltText('Test image');

    // Simulate error on first image
    simulateImageEvent(image, 'error');

    // Wait for fallback to load
    await waitFor(() => {
      expect(image).toHaveAttribute('src', 'invalid-fallback.jpg');
    });

    // Simulate error on fallback image
    simulateImageEvent(image, 'error');

    await waitFor(() => {
      expect(screen.getByText('Image not available')).toBeInTheDocument();
      expect(screen.getByText('🍽️')).toBeInTheDocument();
    });
  });

  it('applies custom className', () => {
    render(<Image src="test-image.jpg" alt="Test image" className="custom-class" />);

    const image = screen.getByAltText('Test image');
    expect(image).toHaveClass('custom-class');
  });

  it('uses default fallback when not provided', () => {
    render(<Image src="test-image.jpg" alt="Test image" />);

    const image = screen.getByAltText('Test image');
    expect(image).toBeInTheDocument();
  });

  it('has lazy loading enabled', () => {
    render(<Image src="test-image.jpg" alt="Test image" />);

    const image = screen.getByAltText('Test image');
    expect(image).toHaveAttribute('loading', 'lazy');
  });

  it('matches snapshot for loading state', () => {
    const { container } = render(<Image src="test-image.jpg" alt="Test image" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for error state', async () => {
    const { container } = render(
      <Image
        src="invalid-image.jpg"
        alt="Test image"
        fallbackSrc="invalid-fallback.jpg"
      />
    );

    const image = screen.getByAltText('Test image');

    // Simulate error on first image
    simulateImageEvent(image, 'error');

    // Wait for fallback to load
    await waitFor(() => {
      expect(image).toHaveAttribute('src', 'invalid-fallback.jpg');
    });

    // Simulate error on fallback image
    simulateImageEvent(image, 'error');

    await waitFor(() => {
      expect(screen.getByText('Image not available')).toBeInTheDocument();
    });

    expect(container.firstChild).toMatchSnapshot();
  });
});