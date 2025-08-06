import Button from '../Button/Button';
import './Empty.scss';

interface EmptyProps {
	clearFilters: () => void;
	text?: string;
}

const Empty: React.FC<EmptyProps> = ({ clearFilters, text }) => {
	return (
		<div className='empty'>
			<p>{text ?? 'Nie znaleziono wpisów dla szukanych wartości'}</p>
			<Button text={'Wyczyść filtry'} onClick={() => clearFilters()} />
		</div>
	);
};

export default Empty;
