import './DebtorFinder.scss';

const DebtorFinder = () => {
	return (
		<div className='debtorFinder'>
			<p>PODAJ NIP LUB NAZWĘ DŁUŻNIKA</p>
			<div className='inputContainer'>
				<input type='text' />
				<button>SZUKAJ</button>
			</div>
		</div>
	);
};

export default DebtorFinder;
