import { useState } from 'react';
import './DebtorFinder.scss';
import InputText from '../../../../components/InputText/InputText';
import Button from '../../../../components/Button/Button';

interface DebtorFinderProps {
	findDebtor: (phrase: string) => Promise<void>;
	isLoading: boolean;
	loadTopDebts: () => Promise<void>;
}

const DebtorFinder: React.FC<DebtorFinderProps> = ({ findDebtor, isLoading, loadTopDebts }) => {
	const [inputValue, setInputValue] = useState('');

	const onSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (inputValue.length === 0) {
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
