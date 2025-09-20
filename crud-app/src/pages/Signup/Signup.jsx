import { useRef, useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import useAxios from "../../hooks/useAxios";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const axiosInstance = useAxios();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImage(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("firstName", e.target.firstName.value);
    formData.append("lastName", e.target.lastName.value);
    formData.append("emailId", e.target.emailId.value);
    formData.append("password", e.target.password.value);
    formData.append("age", e.target.age.value);
    formData.append("gender", e.target.gender.value);
    if (image) formData.append("image", image);

    try {
      const res = await axiosInstance.post("/signup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(res.data);
      navigate("/login");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="backdrop-blur-md bg-white/20 border border-white/30 shadow-xl rounded-2xl w-full max-w-md p-8">
        <motion.h2
          className="text-3xl font-extrabold text-white text-center mb-6"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          Create Account
        </motion.h2>

        <form className="space-y-5" onSubmit={handleOnSubmit}>
          <div className="form-control">
            <div className="flex items-center gap-3 bg-white/30 rounded-lg px-4 py-2">
              <FaUser className="text-white" />
              <input
                type="text"
                placeholder="First Name"
                name="firstName"
                required
                className="bg-transparent w-full outline-none text-white placeholder-white/70"
              />
            </div>
          </div>

          <div className="form-control">
            <div className="flex items-center gap-3 bg-white/30 rounded-lg px-4 py-2">
              <FaUser className="text-white" />
              <input
                type="text"
                placeholder="Last Name"
                name="lastName"
                className="bg-transparent w-full outline-none text-white placeholder-white/70"
              />
            </div>
          </div>

          <div className="form-control">
            <div className="flex items-center gap-3 bg-white/30 rounded-lg px-4 py-2">
              <FaEnvelope className="text-white" />
              <input
                type="email"
                placeholder="Email"
                name="emailId"
                required
                className="bg-transparent w-full outline-none text-white placeholder-white/70"
              />
            </div>
          </div>

          <div className="form-control">
            <input
              type="number"
              placeholder="Age (optional)"
              name="age"
              className="w-full px-4 py-2 rounded-lg outline-none bg-white/30 text-white placeholder-white/70"
            />
          </div>

          <div className="form-control">
            <select
              name="gender"
              className="w-full px-4 py-2 rounded-lg outline-none bg-white/30 text-white placeholder-white/70"
              defaultValue=""
            >
              <option value="" disabled>
                Select Gender (optional)
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-control">
            <div className="flex items-center gap-3 bg-white/30 rounded-lg px-4 py-2">
              <FaLock className="text-white" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                name="password"
                required
                className="bg-transparent w-full outline-none text-white placeholder-white/70"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-white ml-2"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="form-control relative">
            <label className="text-white mb-1">
              Upload Profile Image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              ref={fileInputRef}
              className="w-full px-4 py-2 rounded-lg outline-none bg-white/30 text-white"
            />
            {preview && (
              <div className="relative mt-2 w-32 h-32">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover rounded-full border border-white"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                >
                  <AiOutlineClose size={16} />
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
