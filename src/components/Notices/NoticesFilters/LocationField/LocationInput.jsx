export function LocationInput({ innerRef, innerProps, selectProps }) {
  const { inputValue, placeholder, onCustomInputChange } = selectProps;
  return (
    <input
      ref={innerRef}
      {...innerProps}
      type="text"
      value={inputValue}
      placeholder={placeholder}
      onChange={e => onCustomInputChange(e.target.value)}
      className="w-full bg-transparent text-sm text-textMain leading-tight-custom placeholder:text-textMain outline-none border-0 p-0 m-0"
    />
  );
}
