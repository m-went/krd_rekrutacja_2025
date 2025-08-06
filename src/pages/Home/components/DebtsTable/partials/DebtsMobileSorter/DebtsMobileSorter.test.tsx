import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DebtsMobileSorter from './DebtsMobileSorter';

describe('DebtsMobileSorter', () => {
	it('renders label and select', () => {
		const changeSorter = vi.fn();
		render(<DebtsMobileSorter changeSorter={changeSorter} />);

		expect(screen.getByLabelText(/sortuj/i)).toBeInTheDocument();
		expect(screen.getByRole('combobox')).toBeInTheDocument();
	});

	it('calls changeSorter with correct args on select change', () => {
		const changeSorter = vi.fn();
		render(<DebtsMobileSorter changeSorter={changeSorter} />);

		const select = screen.getByRole('combobox');

		fireEvent.change(select, { target: { value: 'name-asc' } });
		expect(changeSorter).toHaveBeenLastCalledWith('name', true);

		fireEvent.change(select, { target: { value: 'name-desc' } });
		expect(changeSorter).toHaveBeenLastCalledWith('name', false);

		fireEvent.change(select, { target: { value: 'nip-asc' } });
		expect(changeSorter).toHaveBeenLastCalledWith('nip', true);

		fireEvent.change(select, { target: { value: 'value-desc' } });
		expect(changeSorter).toHaveBeenLastCalledWith('value', false);

		fireEvent.change(select, { target: { value: 'date-asc' } });
		expect(changeSorter).toHaveBeenLastCalledWith('date', true);
	});
});
