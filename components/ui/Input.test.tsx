import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

describe('Input', () => {
  it('renders with label', () => {
    render(<Input label='Nombre' placeholder='Tu nombre' />);
    expect(screen.getByLabelText('Nombre')).toBeInTheDocument();
  });

  it('has placeholder', () => {
    render(<Input placeholder='Escribe aquí...' />);
    expect(screen.getByPlaceholderText('Escribe aquí...')).toBeInTheDocument();
  });

  it('renders with error message', () => {
    render(<Input label='Email' error='Email inválido' />);
    expect(screen.getByText('Email inválido')).toBeInTheDocument();
  });

  it('has error border when error is present', () => {
    const { container } = render(<Input error='Error' />);
    const input = container.querySelector('input');
    expect(input?.classList).toContain('border-danger');
  });

  it('is disabled when disabled prop is true', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('handles change events', async () => {
    const onChange = vi.fn();
    render(<Input onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'hola');
    expect(onChange).toHaveBeenCalled();
  });
});
