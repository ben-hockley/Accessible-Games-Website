import AuthCard from './ui/AuthCard';

function Register() {
  return (
    <AuthCard active="register">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium bg-white text-black">
            Username
          </label>
          <input id="username" name="username" type="text" placeholder="Choose a username" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium bg-white text-black">
            Email
          </label>
          <input id="email" name="email" type="email" placeholder="you@example.com" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium bg-white text-black">
            Password
          </label>
          <input id="password" name="password" type="password" placeholder="Create a password" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium bg-white text-black">
            Confirm password
          </label>
          <input id="confirmPassword" name="confirmPassword" type="password" placeholder="Confirm your password" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <button type="submit" aria-label="Create account" className="w-full py-2 bg-white text-black rounded-md">Create account</button>
        </div>
      </form>
    </AuthCard>
  );
}

export default Register;
