/** Contact.jsx - Emily Kotsis-Wilder - 301505192 200925 **/



import { useNavigate } from "react-router-dom"; 

export default function Contact() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("✅ Thank you for your message! Redirecting...");

    
    setTimeout(() => {
      navigate("/"); 
    }, 3000);
  };

  return (
    <>
      <p>Emily Kotsis-Wilder ~ 226-347-0567 ~ em-k-w@hotmail.com</p>

      <p>Send me a message through this form:</p>

      <form onSubmit={handleSubmit}>
        <label>
          Name: <input type="text" name="firstname" required />
        </label>
        <br />

        <label>
          Surname: <input type="text" name="lastname" required />
        </label>
        <br />

        <label>
          Phone: <input type="tel" name="phone" />
        </label>
        <br />

        <label>
          Email: <input type="email" name="email" required />
        </label>
        <br />

        <label>
          Message: <textarea name="message" required />
        </label>
        <br />

        <input type="submit" value="Send" />
      </form>
      <br />
    </>
  );
}
