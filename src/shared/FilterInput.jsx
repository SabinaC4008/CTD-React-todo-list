export default function FilterInput({filterTerm, onFilterChange}){
  return(
    <div>
      <label htmlFor='filterInput' className="flex flex-row gap-4"> Search todos:
        <input
          id='filterInput'
          type="text"
          value={filterTerm}
          onChange={(event) => {onFilterChange(event.target.value)}}
          placeholder='Search by title...'
          maxLength="40"
          className="border border-custom-dark-indigo rounded-xl px-4 py-1"
        />
      </label>
    </div>
  );
}