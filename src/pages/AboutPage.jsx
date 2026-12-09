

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

  return <div>
    <h1>About</h1>
    <p>Small To Do List App to track your todos with</p>
    <h1>Features</h1>
    <ul>
      <li>Add To Dos</li>
      <li>Remove To Dos</li>
      <li>Complete To Dos</li>
      <li>Edit To Dos</li>
      <li>Login and Track To Dos</li>
    </ul>
    <h1>Tech Stack</h1>
    <ul>
      {techStack.map((item) => {
        return <li key={item.id}>{item.content}</li>
      })}
    </ul>
  </div>
}