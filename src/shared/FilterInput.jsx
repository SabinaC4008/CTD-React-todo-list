export default function FilterInput({filterTerm, onFilterChange}){
  return(
    <div>
      <label htmlFor='filterInput'> Search todos:
        <input
          id='filterInput'
          type="text"
          value={filterTerm}
          onChange={(event) => {onFilterChange(event.target.value)}}
          placeholder='Search by title...'
          className="border border-custom-dark-indigo rounded-xl px-4 py-1"
        />
      </label>
    </div>
  );
}