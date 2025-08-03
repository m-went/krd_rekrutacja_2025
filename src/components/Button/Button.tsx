import './Button.scss';

interface ButtonProps {
	text: string;
	type?: 'submit' | 'reset' | 'button' | undefined;
	disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ text, type = 'button', disabled = false }) => {
	return (
		<button className={`button ${disabled ? 'button--disabled' : ''}`} disabled={disabled} type={type}>
			{text}
		</button>
	);
};

export default Button;
