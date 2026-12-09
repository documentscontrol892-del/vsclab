interface PrintCheckboxProps {
  checked?: boolean;
  size?: number;
}

export function PrintCheckbox({ checked = false, size = 8 }: PrintCheckboxProps) {
  return (
    <span
      className="inline-flex items-center justify-center border border-black bg-white shrink-0 align-middle"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        marginRight: '2px',
        transform: 'translateY(-0.5px)',
      }}
    >
      {checked && (
        <svg
          viewBox="0 0 12 12"
          className="w-full h-full text-black"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="2 6.5 4.8 9.2 10 3" />
        </svg>
      )}
    </span>
  );
}

interface DottedValueProps {
  value?: string;
  className?: string;
  minWidth?: string;
}

export function DottedValue({ value, className = '', minWidth = '60px' }: DottedValueProps) {
  return (
    <span
      className={`inline-block border-b border-dotted border-black px-1 leading-tight text-black ${className}`}
      style={{ minWidth }}
    >
      {value && value.trim() ? value : '\u00A0'}
    </span>
  );
}
