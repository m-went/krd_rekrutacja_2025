import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LoadingModal from './LoadingModal';

describe('LoadingModal', () => {
	it('renders with visible class when visible is true', () => {
		render(<LoadingModal visible={true} />);
		const modal = screen.getByText(/ładowanie wyników/i).closest('div.loading-modal');
		expect(modal).toHaveClass('loading-modal--visible');
	});

	it('does not have visible class when visible is false', () => {
		render(<LoadingModal visible={false} />);
		const modal = screen.getByText(/ładowanie wyników/i).closest('div.loading-modal');
		expect(modal).not.toHaveClass('loading-modal--visible');
	});
});
