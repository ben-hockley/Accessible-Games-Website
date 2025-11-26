import AuthCard from './ui/AuthCard';
import { useState } from 'react';

function Register() {
    
    const [errors, setErrors] = useState([]);
    
    async function handleSubmit(e) {
        e.preventDefault();
        // Clears the errors from previous form. 
        setErrors([]);
        
        // Get the form data
        const formData = new FormData(e.target);
        
        // Prepare data format for HTTP request to /register
        const data = {
            username: formData.get("username"),
            email: formData.get("email"),
            password: formData.get("password"),
        };
        
        // Send the request and store the result contents
        const result = await fetch("http://localhost:5290/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        
        // If not ok... (Bad request etc)
        if (!result.ok) {
            const errorResponse = await result.json();
            const message = Object.values(errorResponse.errors).flat();
            
            setErrors(message);
            return;
        }
        
        // Clear the form
        setForm({
            username: "",
            email: "",
            password: "",
            confirmPassword: ""
        });
        
        // If its this far its registered.
        console.log("Register successfully");
    }

    // React State for the form fields.
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    // Updates the fields to black after form submits.
    function updateField(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    
    
    
  return (
    <AuthCard active="register">
      <form onSubmit={handleSubmit} className="space-y-4">

      {errors.length > 0 && (
          <div className="bg-red-100 text-red-800 p-3 rounded-md text-sm whitespace-pre-line">
              {errors.join("\n")}
          </div>
      )}
          
        <div>
          <label htmlFor="username" className="block text-sm font-medium bg-white text-black">
            Username
          </label>
          <input id="username" name="username" value={form.username} onChange={updateField} type="text" placeholder="Choose a username" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium bg-white text-black">
            Email
          </label>
          <input id="email" name="email" value={form.email} onChange={updateField} type="email" placeholder="you@example.com" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium bg-white text-black">
            Password
          </label>
          <input id="password" name="password" value={form.password} onChange={updateField} type="password" placeholder="Create a password" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium bg-white text-black">
            Confirm password
          </label>
          <input id="confirmPassword" name="confirmPassword" value={form.confirmPassword} onChange={updateField} type="password" placeholder="Confirm your password" className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
        </div>

          <div>
          <button type="submit" aria-label="Create account" className="w-full text-white px-4 py-2 flex items-center justify-center rounded-lg bg-blue-900 hover:bg-blue-700 transition-all duration-200">Create account</button>
        </div>
      </form>
    </AuthCard>
  );
}

export default Register;
