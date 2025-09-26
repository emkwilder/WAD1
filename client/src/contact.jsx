/** Contact.jsx - Emily Kotsis-Wilder - 301505192 200925 **/

export default function Contact() {
 return (
 <>
<p> Emily Kotsis-Wilder ~ 226-347-0567 ~ em-k-w@hotmail.com</p>

 <p>
  Send me a message through this form:<br/> </p>
 <form>
  Name: <input type="text" firstname="firstname" />
    <br />  Surname: <input type="text" lastname="lastname" />
    <br />  Phone: <input type="tel" name="phone" />
    <br />  Email: <input type="email" name="email" />
    <br />  Message: <textarea name="message" />
    <br />  <input type="submit" value="Send" />
 </form>        
    <br/>
 </>
 );
}