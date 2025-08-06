import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import DebtsTable from './DebtsTable';
import { mockDebts } from '../../../../__mocks__/mockDebts';

describe('DebtsTable', () => {
	it('renders table with rows', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} />);

		expect(screen.getByText('Edward Szulc (Test)')).toBeInTheDocument();
		expect(screen.getByText('Grażyna Mazur (Test)')).toBeInTheDocument();
		const rows = screen.getAllByRole('row');
		expect(rows.length).toBe(3);
	});

	it('renders LoadingModal when isLoading is true', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={true} />);
		expect(screen.getByText(/ładowanie wyników/i)).toBeInTheDocument();
	});

	it('sorts debts by name descending after clicking DŁUŻNIK header', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} />);

		const nameHeaderButton = screen.getByRole('button', { name: /dłużnik/i });

		fireEvent.click(nameHeaderButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Grażyna Mazur (Test)');
		expect(firstCellRow2).toHaveTextContent('Edward Szulc (Test)');
	});

	it('sorts debts by nip ascending after clicking NIP header', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} />);

		const nipHeaderButton = screen.getByRole('button', { name: /nip/i });
		fireEvent.click(nipHeaderButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Grażyna Mazur (Test)');
		expect(firstCellRow2).toHaveTextContent('Edward Szulc (Test)');
	});

	it('sorts debts by nip ascending after clicking NIP header twice', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} />);

		const nipButton = screen.getByRole('button', { name: /nip/i });
		fireEvent.click(nipButton);
		fireEvent.click(nipButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Edward Szulc (Test)');
		expect(firstCellRow2).toHaveTextContent('Grażyna Mazur (Test)');
	});

	it('sorts debts by value ascending after clicking KWOTA ZADŁUŻENIA header', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} />);

		const valueHeaderButton = screen.getByRole('button', { name: /kwota zadłużenia/i });
		fireEvent.click(valueHeaderButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Grażyna Mazur (Test)');
		expect(firstCellRow2).toHaveTextContent('Edward Szulc (Test)');
	});

	it('sorts debts by nip ascending after clicking KWOTA ZADŁUŻENIA header twice', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} />);

		const valueButton = screen.getByRole('button', { name: /kwota zadłużenia/i });
		fireEvent.click(valueButton);
		fireEvent.click(valueButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Edward Szulc (Test)');
		expect(firstCellRow2).toHaveTextContent('Grażyna Mazur (Test)');
	});

	it('sorts by date ascending after clicking DATA POWSTANIA ZOBOWIĄZANIA header', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} />);

		const dateButton = screen.getByRole('button', { name: /data powstania zobowiązania/i });
		fireEvent.click(dateButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Edward Szulc (Test)');
		expect(firstCellRow2).toHaveTextContent('Grażyna Mazur (Test)');
	});

	it('sorts debts by nip ascending after clicking DATA POWSTANIA ZOBOWIĄZANIA header twice', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} />);

		const dateButton = screen.getByRole('button', { name: /data powstania zobowiązania/i });
		fireEvent.click(dateButton);
		fireEvent.click(dateButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Grażyna Mazur (Test)');
		expect(firstCellRow2).toHaveTextContent('Edward Szulc (Test)');
	});
});
