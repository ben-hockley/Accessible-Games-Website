import AuthCard from './ui/AuthCard';

function Login() {
  return (
    <AuthCard active="login">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium bg-white text-black">
            Username
          </label>
          <input id="username" name="username" type="text" placeholder="Enter your username" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium bg-white text-black">
            Password
          </label>
          <input id="password" name="password" type="password" placeholder="Enter your password" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <button type="submit" aria-label="Login" className="w-full py-2 rounded-md bg-white text-black">Login</button>
        </div>
      </form>
    </AuthCard>
  );
}

export default Login;
