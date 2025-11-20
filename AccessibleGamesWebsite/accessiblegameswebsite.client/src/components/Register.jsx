import { Link } from 'react-router-dom';

function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-center text-2xl font-semibold">Welcome to AccessiPlay</h1>
        <p className="text-center text-sm text-muted-foreground mt-2 mb-4">
          Login or create an account to save your favourites and leave reviews
        </p>

        <div className="flex gap-3 mb-6">
          <Link to="/login" className="w-1/2 text-center px-4 py-2 rounded-md border border-gray-300 text-sm">
            Login
          </Link>
          <button className="w-1/2 text-center px-4 py-2 rounded-md bg-blue-600 text-white text-sm" aria-current="true">
            Register
          </button>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium">
              Username
            </label>
            <input id="username" name="username" type="text" className="mt-1 block w-full rounded-md border p-2" />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <input id="email" name="email" type="email" className="mt-1 block w-full rounded-md border p-2" />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium">
              Password
            </label>
            <input id="password" name="password" type="password" className="mt-1 block w-full rounded-md border p-2" />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium">
              Confirm password
            </label>
            <input id="confirmPassword" name="confirmPassword" type="password" className="mt-1 block w-full rounded-md border p-2" />
          </div>

          <div>
            <button type="submit" className="w-full py-2 bg-green-600 text-white rounded-md">Create account</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
