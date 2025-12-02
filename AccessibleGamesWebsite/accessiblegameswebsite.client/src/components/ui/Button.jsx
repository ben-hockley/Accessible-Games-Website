
function Button({ buttonText, onClick, className = '', children, title }) {
  return (
    <button
      onClick={onClick}
      className={className}
      title={title}
    >
        {children}
        {buttonText}
    </button>
  );
}

export default Button;