import './Button.scss';

interface ButtonProps {
	text: string;
	type?: 'submit' | 'reset' | 'button' | undefined;
	disabled?: boolean;
	onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ text, type = 'button', disabled = false, onClick }) => {
	return (
		<button
			className={`button ${disabled ? 'button--disabled' : ''}`}
			disabled={disabled}
			type={type}
			onClick={onClick}
		>
			{text}
		</button>
	);
};

export default Button;
