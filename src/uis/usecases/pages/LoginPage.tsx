import InputBox from '../../components/InputBox';

function LoginPage() {
  return (
    <form>
      <h1>Login</h1>
      <InputBox type="text" placeholder="Username" icon="bxs-user" />
      <InputBox type="password" placeholder="Password" icon="bxs-lock-alt" />
      <div className="forgot-link"><a href="#">Forgot Password?</a></div>
      <button type="submit" className="btn">Login</button>
    </form>
  );
}

export default LoginPage ;
