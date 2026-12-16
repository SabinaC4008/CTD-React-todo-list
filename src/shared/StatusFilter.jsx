import { useSearchParams } from "react-router"

export default function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams(); 
  const currentStatus = searchParams.get('status') || 'all';

  const handleStatusChange = (status) => {
    const nextParams = new URLSearchParams(searchParams); 

    if(status === 'all'){
      nextParams.delete('status'); 
    } else {
      nextParams.set('status', status); 
    }

    nextParams.set('page', '0');
    if (!nextParams.get('limit')) {
      nextParams.set('limit', '99');
    }

    setSearchParams(nextParams);
  };

  return (
    <div className="flex flex-row gap-2">
      <label htmlFor='statusFilter'>Show:</label>
      <select 
        id='statusFilter'
        value={currentStatus}
        onChange={(e) => handleStatusChange(e.target.value)} 
        className="border border-custom-dark-indigo rounded-xl px-4 py-1"
      >
        <option value='all'>All Todos</option>
        <option value='active'>Active Todos</option>
        <option value='completed'>Completed Todos</option>
      </select>
    </div>
  );
}