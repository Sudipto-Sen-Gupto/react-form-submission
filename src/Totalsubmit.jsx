
import Ownhook from './Ownhook';

const Totalsubmit = () => {
         const [email,handleEmail]=Ownhook('');
         const[pass,handlepass]=Ownhook('')
    const handleSubmit=e=>{
        e.preventDefault();
        console.log("hellow world",email,pass);
    }
    return (
        <div>
           <fieldset>
            <legend>Hook</legend>
            <form onSubmit={handleSubmit}>
                <label htmlFor="">Email:</label>
            <input type="email" name='email'defaultValue={email} onChange={handleEmail} />
            <br />
            <label htmlFor="">Password:</label>
            <input type="password" name='pass' onChange={handlepass}/>
            <br />
            <input type="submit" value="submit" />
            </form>
           </fieldset>
        </div>
    );
};

export default Totalsubmit;