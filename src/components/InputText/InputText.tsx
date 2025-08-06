import clearInputIcon from '/icons/clear-input.png';
import './InputText.scss';
import type { SetStateAction } from 'react';

interface InputTextProps {
	value: string;
	disabled?: boolean;
	setInputValue: React.Dispatch<SetStateAction<string>>;
	id?: string;
	placeholder?: string;
	onClear: () => void;
}

const InputText: React.FC<InputTextProps> = ({ value, disabled = false, setInputValue, id, placeholder, onClear }) => {
	return (
		<div className='input-text'>
			<input
				type='text'
				className='input'
				disabled={disabled}
				value={value}
				onChange={(e) => setInputValue(e.target.value)}
				id={id}
				placeholder={placeholder}
				autoComplete='off'
			/>
			{value ? (
				<button
					className='input-text_clear-button'
					type='button'
					aria-label='clear input'
					onClick={onClear}
					disabled={disabled}
				>
					<img src={clearInputIcon} />
				</button>
			) : null}
		</div>
	);
};

export default InputText;
