import { useEffect, useState, type SetStateAction } from 'react';
import type { Debt, PossibleSorter } from '../../../../interfaces';
import './DebtsTable.scss';
import { formatDate } from '../../../../utils/formatDate';
import DebtsMobileSorter from './partials/DebtsMobileSorter/DebtsMobileSorter';
import TableHead from './partials/TableHead/TableHead';
import LoadingModal from '../../../../components/LoadingModal/LoadingModal';
import Empty from '../../../../components/Empty/Empty';

interface DebtsTableProps {
	debtsList: Debt[] | undefined;
	isLoading: boolean;
	loadTopDebts: () => Promise<void>;
	setInputValue: React.Dispatch<SetStateAction<string>>;
}

const DebtsTable: React.FC<DebtsTableProps> = ({ debtsList, isLoading, setInputValue, loadTopDebts }) => {
	const [activeSorter, setActiveSorter] = useState<{
		name: PossibleSorter;
		ascending: boolean;
	}>({
		name: 'name',
		ascending: true,
	});
	const [sortedDebts, setSortedDebts] = useState<Debt[] | undefined>(debtsList);

	const tableHeaders: { translatedName: string; name: PossibleSorter }[] = [
		{ translatedName: 'DŁUŻNIK', name: 'name' },
		{ translatedName: 'NIP', name: 'nip' },
		{ translatedName: 'KWOTA ZADŁUŻENIA', name: 'value' },
		{ translatedName: 'DATA POWSTANIA ZOBOWIĄZANIA', name: 'date' },
	];

	useEffect(() => {
		if (debtsList === undefined) {
			setSortedDebts(undefined);
			return;
		}

		const sorted: Debt[] = [...debtsList].sort((a: Debt, b: Debt) => {
			const debtName = `${activeSorter.name}-${activeSorter.ascending ? 'asc' : 'desc'}`;

			switch (debtName) {
				case 'name-asc': {
					return a.Name.localeCompare(b.Name);
				}

				case 'name-desc': {
					return b.Name.localeCompare(a.Name);
				}

				case 'nip-asc': {
					return a.NIP.localeCompare(b.NIP);
				}

				case 'nip-desc': {
					return b.NIP.localeCompare(a.NIP);
				}

				case 'value-asc': {
					return a.Value - b.Value;
				}

				case 'value-desc': {
					return b.Value - a.Value;
				}

				case 'date-asc': {
					return new Date(a.Date).getTime() - new Date(b.Date).getTime();
				}

				case 'date-desc': {
					return new Date(b.Date).getTime() - new Date(a.Date).getTime();
				}

				default: {
					return a.Name.localeCompare(b.Name);
				}
			}
		});
		setSortedDebts(sorted);
	}, [activeSorter, debtsList]);

	const changeSorter = (newSorter: PossibleSorter, ascending: boolean) => {
		setActiveSorter({ name: newSorter, ascending });
	};
	return (
		<main className='debts-table'>
			{isLoading && <LoadingModal visible={isLoading} />}
			{sortedDebts && sortedDebts.length > 0 ? (
				<div>
					<DebtsMobileSorter changeSorter={changeSorter} />
					<table className='debts-table_table'>
						<TableHead changeSorter={changeSorter} activeSorter={activeSorter} tableHeaders={tableHeaders} />
						<tbody>
							{sortedDebts.map((debt) => (
								<tr key={debt.Id}>
									<td data-label={tableHeaders[0].translatedName}>{debt.Name}</td>
									<td data-label={tableHeaders[1].translatedName}>{debt.NIP}</td>
									<td data-label={tableHeaders[2].translatedName}>{debt.Value}</td>
									<td data-label={tableHeaders[3].translatedName}>{`${formatDate(debt.Date)}`}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			) : (
				<Empty
					text={sortedDebts === undefined ? 'Wprowadzono za krótką wartość wyszukiwania' : undefined}
					clearFilters={() => {
						setInputValue('');
						loadTopDebts();
					}}
				/>
			)}
		</main>
	);
};

export default DebtsTable;
