import { useState } from "react";
import UserStore from "../../store/userStore";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const navigate = useNavigate()
  const [mode, setMode] = useState("login");

  const { login, signup, loading, error } = UserStore();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    vehicleNumber: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === "login") {
      await login({
        email: form.email,
        password: form.password,
      });
      navigate("/dashboard")
    } else {
      const ok = await signup(form);
      if (ok) setMode("login");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* LEFT IMAGE */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1603133872878-684f208fb84b"
          alt="Delivery Rider"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex items-end p-8">
          <h2 className="text-3xl font-semibold">
            Deliver faster. <br /> Earn smarter.
          </h2>
        </div>
      </div>

      {/* RIGHT AUTH */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold mb-2">
            {mode === "login"
              ? "Delivery Partner Login"
              : "Create Rider Account"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <Input
                placeholder="Full Name"
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            )}

            <Input
              placeholder="Email"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <Input
              placeholder="Mobile Number"
              type="tel"
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
            />

            <Input
              placeholder="Password"
              type="password"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            {mode === "signup" && (
              <Input
                placeholder="Vehicle Number"
                onChange={(e) =>
                  setForm({ ...form, vehicleNumber: e.target.value })
                }
              />
            )}

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              disabled={loading}
              className="w-full bg-white text-black py-2.5 rounded-md font-medium"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Login"
                : "Create Account"}
            </button>
          </form>

          <p className="text-sm text-white/60 mt-6 text-center">
            {mode === "login" ? (
              <>
                Don’t have an account?{" "}
                <button
                  onClick={() => setMode("signup")}
                  className="underline"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already a rider?{" "}
                <button
                  onClick={() => setMode("login")}
                  className="underline"
                >
                  Login
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

const Input = ({ type = "text", ...props }) => (
  <input
    type={type}
    {...props}
    className="w-full bg-black border border-white/20 rounded-md px-3 py-2 text-sm 
               placeholder-white/40 focus:outline-none focus:border-white"
  />
);

export default Auth;
