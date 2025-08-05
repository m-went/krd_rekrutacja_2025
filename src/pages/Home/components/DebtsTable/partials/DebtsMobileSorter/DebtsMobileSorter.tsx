import type { PossibleSorter } from '../../../../../../interfaces';
import './DebtsMobileSorter.scss';

interface DebtsMobileSorterProps {
	changeSorter: (newSorter: PossibleSorter, ascending: boolean) => void;
}

const DebtsMobileSorter: React.FC<DebtsMobileSorterProps> = ({ changeSorter }) => {
	return (
		<div className='debts-table_mobile-sorter'>
			<label htmlFor='sorter-select'>Sortuj:</label>

			<select
				id='sorter-select'
				onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
					changeSorter(e.target.value.split('-')[0] as PossibleSorter, e.target.value.split('-')[1] === 'asc')
				}
			>
				<option value='name-asc'>Nazwa A-Z</option>
				<option value='name-desc'>Nazwa Z-A</option>
				<option value='nip-asc'>NIP rosnąco</option>
				<option value='nip-desc'>NIP malejąco</option>
				<option value='value-asc'>Kwota zadłużenia rosnąco</option>
				<option value='value-desc'>Kwota zadłużenia malejąco</option>
				<option value='date-asc'>Data powstania od najnowszego</option>
				<option value='date-desc'>Data powstania od najstarszego</option>
			</select>
		</div>
	);
};

export default DebtsMobileSorter;
