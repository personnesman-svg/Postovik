import "../AuthRegForm.css"
const AuthRegForm= ()=>{
    return (
    <div className="card">
      <form>
        <label>Name</label>
        <input type="text" placeholder="Vanya"/>

        <label>Email</label>
        <input type="email" placeholder="example@gmail.com"/>

        <label>Password</label>
        <input type="password" placeholder="********"/>

        <div className="row">
          <button className="signin">Sign In</button>
          <a href="#">Forgot Password?</a>
        </div>

        <p className="signup-text">
          Dont have an Account?
          <button className="signup">Sign Up</button>
        </p>
      </form>
    </div>
    );
}
export default AuthRegForm;