import './InputText.scss';

interface InputTextProps {
	value: string;
	disabled?: boolean;
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	id?: string;
}

const InputText: React.FC<InputTextProps> = ({ value, disabled = false, onChange, id }) => {
	return <input type='text' className={`input`} disabled={disabled} value={value} onChange={onChange} id={id} />;
};

export default InputText;
