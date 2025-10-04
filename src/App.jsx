
import './App.css'
import Formaction from './component/formaction/Formaction';
import Controlledfield from './component/required/Controlledfield';
import Uncontrolled from './component/uncontrolled/uncontrolled';
import Totalsubmit from './Totalsubmit';
import Productmanage from './Product/Productmanagement/Productmanage';
import Asset from './component/Asset/Asset';
function App() {
  
const submission=(e)=>{
  e.preventDefault()
 console.log(e.target.name.value);
console.log(e.target.email.value);
}
  return (
    <>
      <div>
      <fieldset>
        <legend>Form</legend>
        <form onSubmit={submission} id='form ' name="name">
          <label htmlFor="">Username:</label>
          <input type="text" name='name'  style={{marginBottom:"20px"}} /> <br />
          <label htmlFor="">Email:</label>
          <input type="email" name='email'  style={{marginBottom:"20px"}} />
          <br />
          <input type="submit" value="submit" />
        </form>
      </fieldset>
            </div>
            <Formaction></Formaction>
            <Controlledfield></Controlledfield>
            
            <Uncontrolled></Uncontrolled>
            <Totalsubmit></Totalsubmit>
            <hr /><hr /><hr />
            <Productmanage></Productmanage>

            <Asset></Asset>
           </>
    
  )
}

export default App
