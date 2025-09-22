import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CategoryButtons } from '../CategoryButtons';
import type { ICategory } from '../../../types/index';

// Mock the custom hooks
jest.mock('@/hooks/useAutoScroll', () => ({
  useAutoScroll: () => ({
    containerRef: { current: null },
    buttonRefs: { current: {} },
  }),
}));

jest.mock('@/hooks/useHorizontalScroll', () => ({
  useHorizontalScroll: () => ({ current: null }),
}));

const mockCategories: ICategory[] = [
  { alias: 'italian', title: 'Italian' },
  { alias: 'mexican', title: 'Mexican' },
  { alias: 'chinese', title: 'Chinese' },
  { alias: 'american', title: 'American' },
];

describe('CategoryButtons', () => {
  const mockOnCategorySelect = jest.fn();

  beforeEach(() => {
    mockOnCategorySelect.mockClear();
  });

  it('renders all category buttons', () => {
    render(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={null}
      />
    );

    expect(screen.getByText('Italian')).toBeInTheDocument();
    expect(screen.getByText('Mexican')).toBeInTheDocument();
    expect(screen.getByText('Chinese')).toBeInTheDocument();
    expect(screen.getByText('American')).toBeInTheDocument();
  });

  it('highlights selected category', () => {
    const selectedCategory = mockCategories[0]; // Italian

    render(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={selectedCategory}
      />
    );

    const italianButton = screen.getByText('Italian');
    const mexicanButton = screen.getByText('Mexican');

    expect(italianButton).toHaveClass('active');
    expect(mexicanButton).not.toHaveClass('active');
  });

  it('calls onCategorySelect when a category is clicked', async () => {
    const user = userEvent.setup();

    render(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={null}
      />
    );

    const italianButton = screen.getByText('Italian');
    await user.click(italianButton);

    expect(mockOnCategorySelect).toHaveBeenCalledWith(mockCategories[0]);
  });

  it('deselects category when clicking the already selected category', async () => {
    const user = userEvent.setup();
    const selectedCategory = mockCategories[0]; // Italian

    render(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={selectedCategory}
      />
    );

    const italianButton = screen.getByText('Italian');
    await user.click(italianButton);

    expect(mockOnCategorySelect).toHaveBeenCalledWith(null);
  });

  it('switches between categories correctly', async () => {
    const user = userEvent.setup();

    const { rerender } = render(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={null}
      />
    );

    // Click Italian
    const italianButton = screen.getByText('Italian');
    await user.click(italianButton);
    expect(mockOnCategorySelect).toHaveBeenCalledWith(mockCategories[0]);

    // Simulate state change
    rerender(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={mockCategories[0]}
      />
    );

    // Click Mexican
    const mexicanButton = screen.getByText('Mexican');
    await user.click(mexicanButton);
    expect(mockOnCategorySelect).toHaveBeenCalledWith(mockCategories[1]);
  });

  it('handles empty categories array', () => {
    const { container } = render(
      <CategoryButtons
        categories={[]}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={null}
      />
    );

    // Should render container but no buttons
    const categoriesContainer = container.querySelector('.restaurantCategories');
    expect(categoriesContainer).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('applies correct CSS classes', () => {
    const { container } = render(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={mockCategories[0]}
      />
    );

    const categoriesContainer = container.querySelector('.restaurantCategories');
    expect(categoriesContainer).toBeInTheDocument();

    const buttons = screen.getAllByRole('button');
    buttons.forEach((button, index) => {
      expect(button).toHaveClass('button');
      if (index === 0) {
        expect(button).toHaveClass('active');
      } else {
        expect(button).not.toHaveClass('active');
      }
    });
  });

  it('matches snapshot with no selection', () => {
    const { container } = render(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={null}
      />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with selected category', () => {
    const { container } = render(
      <CategoryButtons
        categories={mockCategories}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={mockCategories[0]}
      />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with empty categories', () => {
    const { container } = render(
      <CategoryButtons
        categories={[]}
        onCategorySelect={mockOnCategorySelect}
        selectedCategory={null}
      />
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});