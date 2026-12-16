

export default function AboutPage() {
  const techStack = [
    {
      id: 1, 
      content: 'React'
    }, 
    { 
      id: 2, 
      content: 'React Router'
    }, 
    { 
      id: 3, 
      content: 'Vite'
    }, 
  ]; 

  return <div className="flex flex-col items-center">
    <div className="grid gap-6 p-4 sm:w-3/4">
      <div className="text-left">
        <h1 className="text-3xl font-bold font-serif">About</h1>
        <p>Small To Do List App to track your todos</p>
      </div>

      <div className="text-left">
        <h1 className="text-3xl font-bold font-serif">Features</h1>
        <ul>
          <li>Add To Dos</li>
          <li>Remove To Dos</li>
          <li>Complete To Dos</li>
          <li>Edit To Dos</li>
          <li>Login and Track To Dos</li>
        </ul>
      </div>

      <div className="text-left">
        <h1 className="text-3xl font-bold font-serif">Tech Stack</h1>
        <ul>
          {techStack.map((item) => {
            return <li key={item.id}>{item.content}</li>
          })}
        </ul>
      </div>
    </div>
  </div>
}