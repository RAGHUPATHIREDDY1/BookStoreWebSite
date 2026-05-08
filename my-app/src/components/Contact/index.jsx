import Header from '../Header'
import './index.css'
const Contact = () => {
  return (
    <div>
      <Header />
      <h1>Contact</h1>
      <p>If you have any questions, suggestions, or feedback, please feel free to reach out to us. We value your input and are here to assist you in any way we can. You can contact us through the following channels:</p>
      <ul className="contact-info">
        <li className="contact-item">Email:raghuvijay330@gmail.com</li>
        <li className="contact-item">Phone: +91 9346772671</li>
        <li className="contact-item">Address: Madhapur, Hyderabad, Telangana</li>
      </ul>
      <p>Our customer support team is available Monday to Friday from 9:00 AM to 6:00 PM. We strive to respond to all inquiries within 24 hours. Thank you for choosing our bookstore, and we look forward to hearing from you!</p>
    </div>
  )
}   
export default Contact;