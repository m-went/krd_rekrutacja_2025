import { useState } from 'react';
import './DebtorFinder.scss';
import type { Debt } from '../../interfaces';

interface DebtorFinderProps {
	findDebtor: (phrase: string) => Promise<Debt[]>;
}

const DebtorFinder: React.FC<DebtorFinderProps> = ({ findDebtor }) => {
	const [inputValue, setInputValue] = useState('');

	const onSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		findDebtor(inputValue);
	};

	return (
		<div className='debtorFinder'>
			<form onSubmit={onSubmit}>
				<label htmlFor='email'>PODAJ NIP LUB NAZWĘ DŁUŻNIKA</label>
				<div className='inputContainer'>
					<input type='text' value={inputValue} onChange={(e) => setInputValue(e.target.value)} id='email' />
					<button type='submit'>SZUKAJ</button>
				</div>
			</form>
		</div>
	);
};

export default DebtorFinder;
