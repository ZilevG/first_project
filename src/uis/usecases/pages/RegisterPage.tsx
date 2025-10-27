import InputBox from '../../components/InputBox';

function RegisterPage() {
  return (
    <form>
      <h1>Registration</h1>
      <InputBox type="text" placeholder="Name" icon="bxs-user" />
      <InputBox type="email" placeholder="Email" icon= "bxs-envelope"/>
      <InputBox type="password" placeholder="Password" icon="bxs-lock-alt" />
      <InputBox type="password" placeholder="Confirm Password" icon="bxs-lock-alt" />
      <InputBox type="text" placeholder="Address" icon="bxs-home"/>
      <button type="submit" className="btn">Register</button>
    </form>
  );
}

export default RegisterPage ;
