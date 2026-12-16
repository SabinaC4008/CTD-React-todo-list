function TextInputWithLabel({elementId, ref, onChange, labelText, value}){
  return(
    <div className="flex flex-col">
      <label htmlFor={elementId} className="text-center">{labelText}</label>
      <input
        type="text"
        id={elementId}
        ref={ref}
        onChange={onChange}
        value={value}
        className="border border-custom-dark-indigo rounded-xl px-4 py-1"
        maxLength="40"
      />
    </div>
  );
}

export default TextInputWithLabel;