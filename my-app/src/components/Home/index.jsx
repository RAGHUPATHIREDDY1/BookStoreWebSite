import { Link } from 'react-router-dom'
import Header from '../Header'
import './index.css'
const Home = () => {
  return (
    <div>   
        <Header />
       <img className="book-image" src="https://readersbooksclub.com/wp-content/uploads/2025/03/DALL%C2%B7E-2025-03-03-21.52.50-A-powerful-image-of-a-person-reading-a-book-with-golden-rays-of-knowledge-flowing-from-the-pages-into-their-mind-symbolizing-wisdom-and-transformati.webp" alt="Book Reading" />
        <h1>Home</h1>  
        <p>Welcome to our bookstore, a  place where stories, knowledge, and imagination come together. We offer a wide collection of books including fiction, self-development, technology, history, science, biographies, and many more. Whether you are a passionate reader, a student, or someone looking to discover new ideas, our bookstore has something for everyone. Our mission is to make reading enjoyable and accessible by providing quality books at affordable prices. Explore bestselling novels, inspiring biographies, educational resources, and timeless classics all in one place. Reading opens the door to creativity, learning, and personal growth, and we are here to help you find your next favorite book.</p>
        <Link to="/books">
            <button className="explore-button">Explore Books</button>
        </Link>
    </div>
  )
}
export default Home;