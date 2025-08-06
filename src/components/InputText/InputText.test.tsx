import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import InputText from './InputText';

describe('InputText', () => {
	it('renders input with given props', () => {
		const setInputValue = vi.fn();
		render(
			<InputText value='test' setInputValue={setInputValue} id='test-input' placeholder='Type here' onClear={vi.fn()} />
		);
		const input = screen.getByRole('textbox');
		expect(input).toBeInTheDocument();
		expect(input).toHaveValue('test');
		expect(input).toHaveAttribute('id', 'test-input');
		expect(input).toHaveAttribute('placeholder', 'Type here');
	});

	it('calls setInputValue on input change', () => {
		const setInputValue = vi.fn();
		render(<InputText value='' setInputValue={setInputValue} onClear={vi.fn()} />);
		const input = screen.getByRole('textbox');
		fireEvent.change(input, { target: { value: 'n' } });
		expect(setInputValue).toHaveBeenCalledWith('n');
	});

	it('shows clear button when value is not empty', () => {
		render(<InputText value='something' setInputValue={vi.fn()} onClear={vi.fn()} />);
		const clearButton = screen.getByRole('button');
		expect(clearButton).toBeInTheDocument();
	});

	it('calls onClear when clear button is clicked', () => {
		const onClear = vi.fn();
		render(<InputText value='something' setInputValue={vi.fn()} onClear={onClear} />);
		const clearButton = screen.getByRole('button');
		fireEvent.click(clearButton);
		expect(onClear).toHaveBeenCalled();
	});
});
