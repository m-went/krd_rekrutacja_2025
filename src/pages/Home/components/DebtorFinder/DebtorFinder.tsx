import { type SetStateAction } from 'react';
import './DebtorFinder.scss';
import InputText from '../../../../components/InputText/InputText';
import Button from '../../../../components/Button/Button';
import type { Debt } from '../../../../interfaces';

interface DebtorFinderProps {
	findDebtor: (phrase: string) => Promise<{ debts: Debt[] | undefined; status: 200 | 405 } | undefined>;
	isLoading: boolean;
	loadTopDebts: () => Promise<void>;
	inputValue: string;
	setInputValue: React.Dispatch<SetStateAction<string>>;
}

const DebtorFinder: React.FC<DebtorFinderProps> = ({
	findDebtor,
	isLoading,
	loadTopDebts,
	inputValue,
	setInputValue,
}) => {
	const onSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (inputValue === '') {
			loadTopDebts();
		} else {
			findDebtor(inputValue);
		}
	};

	return (
		<div className='debtor-finder'>
			<form onSubmit={onSubmit}>
				<label htmlFor='debtor-input'>PODAJ NIP LUB NAZWĘ DŁUŻNIKA</label>
				<div className='debtor-finder_input-container'>
					<InputText
						disabled={isLoading}
						value={inputValue}
						setInputValue={setInputValue}
						id='debtor-input'
						placeholder='Jan Kowalski'
						onClear={() => {
							setInputValue('');
							loadTopDebts();
						}}
					/>
					<Button text='SZUKAJ' type='submit' disabled={isLoading} />
				</div>
			</form>
		</div>
	);
};

export default DebtorFinder;
