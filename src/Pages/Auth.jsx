import React, { useState } from 'react'
import { Button, Label } from "flowbite-react";
import { loginApi, registerApi } from '../Service/ApiService';
import { useNavigate } from 'react-router-dom'


export default function Auth({insideRegister}) {

    const navigate=useNavigate()
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);


    const [userDetails,setUserDetails]=useState({
    username:'',
    email:'',
    password:''
  })
  console.log(userDetails);


const userregister = async (event) => {
  event.preventDefault();
  setMessage("");
  setLoading(true);

  try {
    const res = await registerApi(userDetails);
    setMessage(res.data.message || "Account created successfully.");
  } catch (err) {
    setMessage(err.response?.data?.message || "Could not create the account.");
  } finally {
    setLoading(false);
  }
};

// login

const handleLogin = async (event) => {
  event.preventDefault();
  setMessage("");
  setLoading(true);

  try {
    const res = await loginApi(userDetails);
    console.log(res);

    if (res.status === 201) {
      sessionStorage.setItem(
        "userData",
        JSON.stringify(res.data.existingUser)
      );
      sessionStorage.setItem("userToken", res.data.token);

      const user = res.data.existingUser;

      if (user.role === "admin") {
        navigate("/admindashboard");
      } else {
        navigate("/");
      }
    }
  } catch (err) {
    setMessage(
      err.response?.data?.message ||
      "Could not log in. Check your email, password, and internet connection."
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <div>
<main className="flex min-h-[calc(100vh-160px)] items-center justify-center bg-purple-50 px-4 py-12">
  <form
 onSubmit={insideRegister ? userregister : handleLogin}
     className="w-full max-w-md space-y-5 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-purple-100"
  >
    <h1 className="mb-4 text-center font-serif text-4xl font-bold text-green-900">
      {insideRegister ? "Register" : "Login"}
    </h1>

    {insideRegister && (
      <div>
        <Label htmlFor="name" value="Full name" />
        <input
          id="name"
          name="username"
          type="text"
          placeholder="Username"
          value={userDetails.username}
          onChange={(e) =>
            setUserDetails({ ...userDetails, username: e.target.value })
          }
          required
          className="w-full rounded-lg border border-gray-300 p-3"
        />
      </div>
    )}

    <div>
      <Label htmlFor="email" value="Email address" />
      <input
        id="email"
        name="email"
        type="email"
        placeholder="Email"
        value={userDetails.email}
        onChange={(e) =>
          setUserDetails({ ...userDetails, email: e.target.value })
        }
        required
        className="w-full rounded-lg border border-gray-300 p-3"
      />
    </div>

    <div>
      <Label htmlFor="password" value="Password" />
      <input
        id="password"
        name="password"
        type="password"
        placeholder="Password"
        minLength={4}
        value={userDetails.password}
        onChange={(e) =>
          setUserDetails({ ...userDetails, password: e.target.value })
        }
        required
        className="w-full rounded-lg border border-gray-300 p-3"
      />
    </div>

    <div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-purple-700 hover:bg-purple-800"
      >
        {loading
          ? (insideRegister ? "Creating account…" : "Logging in…")
          : (insideRegister ? "Create account" : "Login")}
      </Button>

      {message && (
        <p className="mt-3 rounded-lg bg-purple-50 p-3 text-center text-sm text-purple-800">
          {message}
        </p>
      )}

      <p className="mt-3 text-center text-sm text-gray-600">
        {insideRegister ? (
          <>
            Already have an account?{" "}
            <a href="/login" className="font-medium text-purple-700 hover:underline">
              Log in
            </a>
          </>
        ) : (
          <>
            Don’t have an account?{" "}
            <a href="/register" className="font-medium text-purple-700 hover:underline">
              Register now
            </a>
          </>
        )}
      </p>
    </div>
  </form>
</main>
    </div>
  )
}
