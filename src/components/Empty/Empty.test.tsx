import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Empty from './Empty';

describe('Empty component', () => {
	it('renders default text when no text prop is provided', () => {
		render(<Empty clearFilters={vi.fn()} />);
		expect(screen.getByText('Nie znaleziono wpisów dla szukanych wartości')).toBeInTheDocument();
	});

	it('renders custom text when text prop is provided', () => {
		const customText = 'Brak wyników wyszukiwania';
		render(<Empty clearFilters={vi.fn()} text={customText} />);
		expect(screen.getByText(customText)).toBeInTheDocument();
	});

	it('calls clearFilters callback when button is clicked', () => {
		const clearFiltersMock = vi.fn();
		render(<Empty clearFilters={clearFiltersMock} />);
		const button = screen.getByRole('button', { name: /wyczyść filtry/i });
		fireEvent.click(button);
		expect(clearFiltersMock).toHaveBeenCalledTimes(1);
	});
});
