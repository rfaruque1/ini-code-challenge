interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export const Button = ({ label, onClick, disabled }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-fit mt-4 disabled:opacity-50 hover:opacity-90 bg-[var(--primary-button-color)] text-white py-3 px-5 rounded-full cursor-pointer disabled:cursor-not-allowed"
    >
      {label}
    </button>
  );
};
