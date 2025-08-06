import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DebtsTable from './DebtsTable';
import userEvent from '@testing-library/user-event';
import { mockDebts } from '../../../../__mocks__/mockDebtsResponses';

describe('DebtsTable', () => {
	it('renders table with rows', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);

		expect(screen.getByText('Edward Szulc (Test)')).toBeInTheDocument();
		expect(screen.getByText('Grażyna Mazur (Test)')).toBeInTheDocument();
		const rows = screen.getAllByRole('row');
		expect(rows.length).toBe(3);
	});

	it('renders LoadingModal when isLoading is true', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={true} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);
		expect(screen.getByText(/ładowanie wyników/i)).toBeInTheDocument();
	});

	it('sorts debts by name descending after clicking DŁUŻNIK header', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);

		const nameHeaderButton = screen.getByRole('button', { name: /dłużnik/i });

		fireEvent.click(nameHeaderButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Grażyna Mazur (Test)');
		expect(firstCellRow2).toHaveTextContent('Edward Szulc (Test)');
	});

	it('sorts debts by nip ascending after clicking NIP header', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);

		const nipHeaderButton = screen.getByRole('button', { name: /nip/i });
		fireEvent.click(nipHeaderButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Grażyna Mazur (Test)');
		expect(firstCellRow2).toHaveTextContent('Edward Szulc (Test)');
	});

	it('sorts debts by nip ascending after clicking NIP header twice', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);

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
		render(<DebtsTable debtsList={mockDebts} isLoading={false} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);

		const valueHeaderButton = screen.getByRole('button', { name: /kwota zadłużenia/i });
		fireEvent.click(valueHeaderButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Grażyna Mazur (Test)');
		expect(firstCellRow2).toHaveTextContent('Edward Szulc (Test)');
	});

	it('sorts debts by nip ascending after clicking KWOTA ZADŁUŻENIA header twice', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);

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
		render(<DebtsTable debtsList={mockDebts} isLoading={false} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);

		const dateButton = screen.getByRole('button', { name: /data powstania zobowiązania/i });
		fireEvent.click(dateButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Edward Szulc (Test)');
		expect(firstCellRow2).toHaveTextContent('Grażyna Mazur (Test)');
	});

	it('sorts debts by nip ascending after clicking DATA POWSTANIA ZOBOWIĄZANIA header twice', () => {
		render(<DebtsTable debtsList={mockDebts} isLoading={false} loadTopDebts={vi.fn()} setInputValue={vi.fn()} />);

		const dateButton = screen.getByRole('button', { name: /data powstania zobowiązania/i });
		fireEvent.click(dateButton);
		fireEvent.click(dateButton);

		const rows = screen.getAllByRole('row');
		const firstCellRow1 = rows[1].querySelector('td');
		const firstCellRow2 = rows[2].querySelector('td');

		expect(firstCellRow1).toHaveTextContent('Grażyna Mazur (Test)');
		expect(firstCellRow2).toHaveTextContent('Edward Szulc (Test)');
	});

	it('calls setInputValue("") and loadTopDebts when clearFilters button is clicked', async () => {
		const setInputValueMock = vi.fn();
		const loadTopDebtsMock = vi.fn().mockResolvedValue(undefined);

		render(
			<DebtsTable
				debtsList={undefined}
				isLoading={false}
				setInputValue={setInputValueMock}
				loadTopDebts={loadTopDebtsMock}
			/>
		);

		const clearButton = screen.getByRole('button', { name: /wyczyść filtry/i });
		await userEvent.click(clearButton);

		expect(setInputValueMock).toHaveBeenCalledWith('');
		expect(loadTopDebtsMock).toHaveBeenCalled();
	});
});
