import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RestaurantCard } from '../RestaurantCard';
import type { IRestaurant } from '../../../types/restaurant';
import type { IButtonProps } from '../../common/Button/types';
import type { IImageProps } from '../../common/Image/types';

// Mock the hooks and components
jest.mock('@/hooks/useScrollAnimation', () => ({
  useScrollAnimation: () => ({
    ref: jest.fn(),
    isVisible: true,
  }),
}));

jest.mock('@/components/common/Button', () => ({
  Button: ({ children, onClick, disabled, className }: IButtonProps) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      data-testid="view-button"
    >
      {children}
    </button>
  ),
}));

jest.mock('@/components/common/Image', () => ({
  Image: ({ src, alt, className }: IImageProps) => (
    <img
      src={src}
      alt={alt}
      className={className}
      data-testid="restaurant-image"
    />
  ),
}));

jest.mock('../utils/renderStarts', () => ({
  renderStars: (rating: number) => (
    <div data-testid="stars">{rating} stars</div>
  ),
}));

// Helper para setup/cleanup de window.open mock
const withWindowOpenMock = (testFn: (mockOpen: jest.Mock) => Promise<void> | void) => {
  return async () => {
    const originalOpen = window.open;
    const mockOpen = jest.fn();
    window.open = mockOpen;

    try {
      await testFn(mockOpen);
    } finally {
      window.open = originalOpen;
      mockOpen.mockReset();
    }
  };
};

const mockRestaurant: IRestaurant = {
  id: '1',
  alias: 'test-restaurant',
  name: 'Test Restaurant',
  image_url: 'https://example.com/image.jpg',
  is_closed: false,
  url: 'https://example.com/restaurant',
  review_count: 100,
  rating: 4.5,
  price: '$$',
  categories: [],
  coordinates: {
    latitude: 37.7749,
    longitude: -122.4194
  },
  transactions: [],
  location: {
    address1: '123 Test St',
    city: 'Test City',
    state: 'TS',
    zip_code: '12345',
    country: 'US',
    display_address: ['123 Test St', 'Test City, TS 12345']
  },
  phone: '555-1234',
  display_phone: '(555) 123-4567',
  distance: 0.5
};

describe('RestaurantCard', () => {
  it('renders restaurant information correctly', () => {
    render(<RestaurantCard restaurant={mockRestaurant} />);

    expect(screen.getByText('Test Restaurant')).toBeInTheDocument();
    expect(screen.getByText('$$')).toBeInTheDocument();
    expect(screen.getByTestId('stars')).toHaveTextContent('4.5 stars');
    expect(screen.getByTestId('restaurant-image')).toHaveAttribute('alt', 'Test Restaurant');
    expect(screen.getByTestId('view-button')).toHaveTextContent('VIEW');
  });

  it('handles restaurant without image_url', () => {
    const restaurantWithoutImage = { ...mockRestaurant, image_url: '' } as IRestaurant;
    render(<RestaurantCard restaurant={restaurantWithoutImage} />);

    const image = screen.getByTestId('restaurant-image');
    expect(image).toHaveAttribute('src', '/placeholder-restaurant.jpg');
  });

  it('handles restaurant without rating', () => {
    const restaurantWithoutRating = { ...mockRestaurant, rating: 0 } as IRestaurant;
    render(<RestaurantCard restaurant={restaurantWithoutRating} />);

    expect(screen.getByTestId('stars')).toHaveTextContent('0 stars');
  });

  it('handles restaurant without price', () => {
    const restaurantWithoutPrice = { ...mockRestaurant, price: undefined };
    render(<RestaurantCard restaurant={restaurantWithoutPrice} />);

    expect(screen.getByText('$')).toBeInTheDocument();
  });

  it('opens restaurant URL when clicked', withWindowOpenMock(async (mockOpen) => {
    const user = userEvent.setup();

    render(<RestaurantCard restaurant={mockRestaurant} />);

    const card = screen.getByText('Test Restaurant').closest('div');
    if (card) {
      await user.click(card);
    }

    expect(mockOpen).toHaveBeenCalledWith(
      'https://example.com/restaurant',
      '_blank',
      'noopener,noreferrer'
    );
  }));

  it('opens restaurant URL when view button is clicked', withWindowOpenMock(async (mockOpen) => {
    const user = userEvent.setup();

    render(<RestaurantCard restaurant={mockRestaurant} />);

    const viewButton = screen.getByTestId('view-button');
    await user.click(viewButton);

    expect(mockOpen).toHaveBeenCalledWith(
      'https://example.com/restaurant',
      '_blank',
      'noopener,noreferrer'
    );
  }));

  it('disables view button when no URL is provided', () => {
    const restaurantWithoutUrl = { ...mockRestaurant, url: '' } as IRestaurant;
    render(<RestaurantCard restaurant={restaurantWithoutUrl} />);

    const viewButton = screen.getByTestId('view-button');
    expect(viewButton).toBeDisabled();
  });

  it('displays restaurant name in title attribute for accessibility', () => {
    render(<RestaurantCard restaurant={mockRestaurant} />);

    const nameElement = screen.getByText('Test Restaurant');
    expect(nameElement).toHaveAttribute('title', 'Test Restaurant');
  });

  it('displays rating in title attribute for accessibility', () => {
    render(<RestaurantCard restaurant={mockRestaurant} />);

    const starsContainer = screen.getByTitle('Rating: 4.5');
    expect(starsContainer).toBeInTheDocument();
  });

  it('matches snapshot for complete restaurant data', () => {
    const { container } = render(<RestaurantCard restaurant={mockRestaurant} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for restaurant without optional fields', () => {
    const minimalRestaurant: IRestaurant = {
      ...mockRestaurant,
      image_url: '',
      rating: 0,
      price: undefined,
      url: '',
    };

    const { container } = render(<RestaurantCard restaurant={minimalRestaurant} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});