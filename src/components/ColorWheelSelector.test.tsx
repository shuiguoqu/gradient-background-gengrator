import { render, screen, fireEvent } from '@testing-library/react';
import { ColorWheelSelector } from './ColorWheelSelector';

// Mock react-color components
jest.mock('react-color', () => ({
  CirclePicker: ({ color, onChange, className, circleSize, spacing }) => (
    <div 
      data-testid="circle-picker" 
      className={className}
      style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
    >
      <div 
        data-testid="color-wheel" 
        onClick={() => onChange({ hex: '#ff0000' })}
        style={{
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          backgroundColor: color,
          cursor: 'pointer'
        }}
      />
    </div>
  ),
}));

describe('ColorWheelSelector', () => {
  const mockSetColors = jest.fn();
  const defaultColors = ['#5135FF', '#FF5828'];

  beforeEach(() => {
    mockSetColors.mockClear();
  });

  test('renders color wheel selector', () => {
    render(
      <ColorWheelSelector
        colors={defaultColors}
        setColors={mockSetColors}
      />
    );

    expect(screen.getByTestId('circle-picker')).toBeInTheDocument();
    expect(screen.getByText('Color Wheel')).toBeInTheDocument();
    expect(screen.getByText('Free')).toBeInTheDocument();
    expect(screen.getByText('Recommended')).toBeInTheDocument();
  });

  test('renders current colors', () => {
    render(
      <ColorWheelSelector
        colors={defaultColors}
        setColors={mockSetColors}
      />
    );

    expect(screen.getByText('#5135FF')).toBeInTheDocument();
    expect(screen.getByText('#FF5828')).toBeInTheDocument();
  });

  test('switches between free and recommended modes', () => {
    render(
      <ColorWheelSelector
        colors={defaultColors}
        setColors={mockSetColors}
      />
    );

    // Click on Recommended mode
    fireEvent.click(screen.getByText('Recommended'));
    expect(screen.getByText('Recommended Colors')).toBeInTheDocument();

    // Click on Free mode
    fireEvent.click(screen.getByText('Free'));
    expect(screen.queryByText('Recommended Colors')).not.toBeInTheDocument();
  });

  test('adds color in free mode', () => {
    render(
      <ColorWheelSelector
        colors={defaultColors}
        setColors={mockSetColors}
      />
    );

    // Click on color wheel to select a color
    fireEvent.click(screen.getByTestId('color-wheel'));

    // Click on Add Selected Color button
    const addButton = screen.getByText('Add Selected Color');
    fireEvent.click(addButton);

    expect(mockSetColors).toHaveBeenCalledWith([...defaultColors, '#ff0000']);
  });

  test('generates recommended colors', () => {
    render(
      <ColorWheelSelector
        colors={defaultColors}
        setColors={mockSetColors}
      />
    );

    // Switch to recommended mode
    fireEvent.click(screen.getByText('Recommended'));

    // Click on color wheel to select a color
    fireEvent.click(screen.getByTestId('color-wheel'));

    // Check if recommended colors section is visible
    expect(screen.getByText('Recommended Colors')).toBeInTheDocument();
  });

  test('limits maximum colors to 8', () => {
    const maxColors = Array(8).fill('#000000');
    
    render(
      <ColorWheelSelector
        colors={maxColors}
        setColors={mockSetColors}
      />
    );

    // Check if Add Selected Color button is not present
    expect(screen.queryByText('Add Selected Color')).not.toBeInTheDocument();
  });
});
