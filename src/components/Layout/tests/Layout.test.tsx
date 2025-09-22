import { render, screen } from '@testing-library/react';
import { Layout } from '../Layout';

describe('Layout', () => {
  it('renders children correctly', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('applies correct CSS classes', () => {
    const { container } = render(
      <Layout>
        <div>Content</div>
      </Layout>
    );

    const layout = container.firstChild as HTMLElement;
    const main = layout.querySelector('main');

    expect(layout).toHaveClass('layout');
    expect(main).toHaveClass('container');
  });

  it('applies custom className', () => {
    const { container } = render(
      <Layout className="custom-layout">
        <div>Content</div>
      </Layout>
    );

    const layout = container.firstChild as HTMLElement;
    expect(layout).toHaveClass('layout');
    expect(layout).toHaveClass('custom-layout');
  });

  it('matches snapshot', () => {
    const { container } = render(
      <Layout>
        <div>Snapshot Content</div>
      </Layout>
    );

    expect(container.firstChild).toMatchSnapshot();
  });
});