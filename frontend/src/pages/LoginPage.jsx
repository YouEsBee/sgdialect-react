export default function LoginPage() {
    function togglePassword() {
        var pw = document.getElementById("password-input");
        if (pw.type === "password") {
            pw.type = "text";
        } else {
            pw.type = "password";
        }
    }
    
    return (
        <>
        <h1>Sign In</h1>
        <form className="sign-in-form">
            <label>Email</label>
            <input className="email-field" type="email"/>
            
            <label>Password</label>
            <input id="password-input" className="password-field" type="password"/>
            <label><input type="checkbox" onClick={togglePassword}/> &nbsp; Show Password</label>
            
            <button className="btn-login" type="submit">Continue</button>

            <br/><br/>
            <p>No account yet?</p>
            <button>Create Account</button>
        </form>
        </>
    );
};