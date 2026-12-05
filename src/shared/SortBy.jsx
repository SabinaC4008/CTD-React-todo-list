export default function SortBy({sortBy, sortDirection, onSortByChange, onSortDirectionChange}){
  return(
    <>
      <label htmlFor="sort by"> Sort By 
        <select id= "sort by" name="Sort By" value={sortBy} onChange={onSortByChange}>
          <option value='createdAt'>Created At</option>
          <option value='title'>Title</option>
        </select>
      </label>

      <label htmlFor="order"> Order By 
        <select id="order" name="Order" value={sortDirection} onChange={onSortDirectionChange}>
          <option value='desc'>Descending</option>
          <option value='asc'>Ascending</option>
        </select>
      </label>
    </>
  );
}