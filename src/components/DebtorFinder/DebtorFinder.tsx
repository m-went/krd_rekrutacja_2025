import { useState } from 'react';
import './DebtorFinder.scss';
import type { Debt } from '../../interfaces';
import Button from '../Button/Button';
import InputText from '../InputText/InputText';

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
				<label htmlFor='debtorInput'>PODAJ NIP LUB NAZWĘ DŁUŻNIKA</label>
				<div className='inputContainer'>
					<InputText value={inputValue} setInputValue={setInputValue} id='debtorInput' placeholder='Jan Kowalski' />
					<Button text='SZUKAJ' type='submit' disabled={false} />
				</div>
			</form>
		</div>
	);
};

export default DebtorFinder;
