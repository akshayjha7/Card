import './App.css'
import UserCard from './component/UserCard'

function App() {

  return (
    <div className='grid grid-cols-4 gap-1 max-[1200px]:grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 p-[1rem]'>
      <UserCard name="Akshay Jha" role="Java Full Stack Developer" likeCount="120k" commentCount="10k" shareCount="1k" />
      <UserCard name="Prashant" role="Frontend Developer" likeCount="95k" commentCount="8k" shareCount="500" />
      <UserCard name="MS Dhoni" role="Backend Developer" likeCount="80k" commentCount="6k" shareCount="300" />
      <UserCard name="Shivam" role="DevOps Engineer" likeCount="65k" commentCount="5k" shareCount="200" />
    </div>
  )
}

export default App
