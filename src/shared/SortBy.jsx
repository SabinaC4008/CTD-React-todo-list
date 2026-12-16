export default function SortBy({sortBy, sortDirection, onSortByChange, onSortDirectionChange}){
  return(
    <div className="flex flex-col gap-2 items-center justify-center sm:flex-row sm:gap-12 ">
      <label htmlFor="sort by" className="flex flex-row gap-2"> Sort By 
        <select id= "sort by" name="Sort By" value={sortBy} onChange={onSortByChange} className="border border-custom-dark-indigo rounded-xl px-4 py-1">
          <option value='createdAt'>Created At</option>
          <option value='title'>Title</option>
        </select>
      </label>

      <label htmlFor="order" className="flex flex-row gap-2"> Order By 
        <select id="order" name="Order" value={sortDirection} onChange={onSortDirectionChange} className="border border-custom-dark-indigo rounded-xl px-4 py-1">
          <option value='desc'>Descending</option>
          <option value='asc'>Ascending</option>
        </select>
      </label>
    </div>
  );
}