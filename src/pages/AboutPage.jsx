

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
        <p>Small To Do List App to track your todos. It is a website that allows you to keep track of your to-do list. It is a to-do list that is aim at reducing stress and providing an upbeat experience while the user tracks their task with it. This project showcases my exposure and practice in utilizing react features such as state management, hooks, while demonstrating my skills in software design decisions, responsive design and github workflow.</p>
      </div>

      <div className="text-left">
        <h1 className="text-3xl font-bold font-serif">Features</h1>
        <ul className="list-disc pl-10">
          <li>Add/Remove Tasks</li>
          <li>Complete/Remove Complete on Tasks</li>
          <li>Filter Tasks by Completion</li>
          <li>Edit/Update To Dos</li>
          <li>Login and Track Completion Progress with Stats</li>
        </ul>
      </div>

      <div className="text-left">
        <h1 className="text-3xl font-bold font-serif">Tech Stack</h1>
        <ul className="list-disc pl-10">
          {techStack.map((item) => {
            return <li key={item.id}>{item.content}</li>
          })}
        </ul>
      </div>
    </div>
  </div>
}