import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Button from './Button';

describe('Button', () => {
	it('renders button with given text', () => {
		render(<Button text='Click me' />);
		expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
	});

	it('accepts custom type prop', () => {
		render(<Button text='Submit' type='submit' />);
		const button = screen.getByRole('button', { name: /submit/i });
		expect(button).toHaveAttribute('type', 'submit');
	});

	it('is disabled when disabled prop is true', () => {
		render(<Button text='Disabled' disabled />);
		const button = screen.getByRole('button', { name: /disabled/i });
		expect(button).toBeDisabled();
		expect(button).toHaveClass('button--disabled');
	});
});
