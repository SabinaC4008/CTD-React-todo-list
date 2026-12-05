export default function FilterInput({filterTerm, onFilterChange}){
  return(
    <div>
      <label htmlFor='filterInput'> Search todos:
        <input
          id='filterInput'
          type="text"
          value={filterTerm}
          onChange={onFilterChange}
          placeholder='Search by title...'
        />
      </label>
    </div>
  );
}