import React, { useState, useEffect } from "react";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
  });


  let { firstName, lastName, email, phone, dob, gender, address } = formData;

  const [savedData, setSavedData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  
  useEffect(() => {
    const storedData = localStorage.getItem("personalInfo");
    if (storedData) {
      setSavedData(JSON.parse(storedData));
    }
  }, []);

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("personalInfo", JSON.stringify(formData));
    setSavedData(formData);
    setIsEditing(false);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dob: "",
      gender: "",
      address: "",
    });
  };


  const handleEdit = () => {
    setFormData(savedData);
    setIsEditing(true);
  };

  
  const handleDelete = () => {
    localStorage.removeItem("personalInfo");
    setSavedData(null);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dob: "",
      gender: "",
      address: "",
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center gap-6 px-4 pb-12 pt-8 bg-[#ffd8bf]">
      <h1 className="text-3xl font-extrabold tracking-wide text-[#5a3e2b] drop-shadow-sm animate-[fadeInUp_400ms_ease-out_both]">Personal Information Manager</h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-gradient-to-b from-white to-[#fff1e6] border border-[#7a533a26] rounded-2xl shadow-[0_10px_25px_rgba(63,42,32,0.15)] p-6"
      >
        <div className="space-y-3">
          <label className="block font-bold text-[#6b4a34] mb-1">First Name</label>
          <input
            type="text"
            name="firstName"
            value={firstName}
            onChange={handleChange}
            required
            className="w-full bg-white text-[#5a3e2b] border border-[#7a533a40] rounded-xl px-3 py-2 outline-none transition focus:border-[#ff9b5b] focus:ring-4 focus:ring-[#ff9b5b2e] hover:border-[#7a533a73]"
          />
        </div>

        <div className="mt-3">
          <label className="block font-bold text-[#6b4a34] mb-1">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={lastName}
            onChange={handleChange}
            required
            className="w-full bg-white text-[#5a3e2b] border border-[#7a533a40] rounded-xl px-3 py-2 outline-none transition focus:border-[#ff9b5b] focus:ring-4 focus:ring-[#ff9b5b2e] hover:border-[#7a533a73]"
          />
        </div>

        <div className="mt-3">
          <label className="block font-bold text-[#6b4a34] mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleChange}
            required
            className="w-full bg-white text-[#5a3e2b] border border-[#7a533a40] rounded-xl px-3 py-2 outline-none transition focus:border-[#ff9b5b] focus:ring-4 focus:ring-[#ff9b5b2e] hover:border-[#7a533a73]"
          />
        </div>

        <div className="mt-3">
          <label className="block font-bold text-[#6b4a34] mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={handleChange}
            required
            className="w-full bg-white text-[#5a3e2b] border border-[#7a533a40] rounded-xl px-3 py-2 outline-none transition focus:border-[#ff9b5b] focus:ring-4 focus:ring-[#ff9b5b2e] hover:border-[#7a533a73]"
          />
        </div>

        <div className="mt-3">
          <label className="block font-bold text-[#6b4a34] mb-1">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={dob}
            onChange={handleChange}
            required
            className="w-full bg-white text-[#5a3e2b] border border-[#7a533a40] rounded-xl px-3 py-2 outline-none transition focus:border-[#ff9b5b] focus:ring-4 focus:ring-[#ff9b5b2e] hover:border-[#7a533a73]"
          />
        </div>

        <div className="mt-3">
          <label className="block font-bold text-[#6b4a34] mb-1">Gender</label>
          <div className="flex items-center gap-4 text-[#6b4a34] font-semibold">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={gender === "Male"}
                onChange={handleChange}
                className="accent-[#ff9b5b] mr-1"
              />{" "}
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={gender === "Female"}
                onChange={handleChange}
                className="accent-[#ff9b5b] mr-1"
              />{" "}
              Female
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Other"
                checked={gender === "Other"}
                onChange={handleChange}
                className="accent-[#ff9b5b] mr-1"
              />{" "}
              Other
            </label>
          </div>
        </div>

        <div className="mt-3">
          <label className="block font-bold text-[#6b4a34] mb-1">Address</label>
          <textarea
            name="address"
            value={address}
            onChange={handleChange}
            required
            className="w-full bg-white text-[#5a3e2b] border border-[#7a533a40] rounded-xl px-3 py-2 outline-none transition focus:border-[#ff9b5b] focus:ring-4 focus:ring-[#ff9b5b2e] hover:border-[#7a533a73] min-h-24"
          ></textarea>
        </div>

        <div className="w-full flex justify-center mt-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-8 py-2 rounded-full font-extrabold text-white bg-gradient-to-b from-[#ffad7a] to-[#ff9b5b] shadow-[0_8px_18px_rgba(255,171,110,0.35)] transition will-change-transform hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(255,155,91,0.45)] active:translate-y-0 active:scale-[0.98]"
          >
            {isEditing ? "Update" : "Submit"}
          </button>
        </div>
      </form>

      {savedData && (
        <div className="w-full max-w-3xl bg-gradient-to-b from-white to-[#fff1e6] border border-[#7a533a26] rounded-2xl shadow-[0_10px_25px_rgba(63,42,32,0.15)] p-6 mt-10 min-h-[28rem]">
          <h2 className="text-xl font-extrabold text-[#5a3e2b] mb-3">User Information</h2>
          <table className="w-full border border-[#7a533a2e] rounded-lg overflow-hidden">
            <tbody>
              <tr>
                <td className="w-2/5 px-4 py-2 font-bold text-[#6b4a34] bg-[#fff] border-b border-[#7a533a2e]">First Name</td>
                <td className="px-4 py-2 bg-[#fff1e6] border-b border-[#7a533a2e]">{savedData.firstName}</td>
              </tr>
              <tr>
                <td className="w-2/5 px-4 py-2 font-bold text-[#6b4a34] bg-[#fff] border-b border-[#7a533a2e]">Last Name</td>
                <td className="px-4 py-2 bg-[#fff1e6] border-b border-[#7a533a2e]">{savedData.lastName}</td>
              </tr>
              <tr>
                <td className="w-2/5 px-4 py-2 font-bold text-[#6b4a34] bg-[#fff] border-b border-[#7a533a2e]">Email</td>
                <td className="px-4 py-2 bg-[#fff1e6] border-b border-[#7a533a2e]">{savedData.email}</td>
              </tr>
              <tr>
                <td className="w-2/5 px-4 py-2 font-bold text-[#6b4a34] bg-[#fff] border-b border-[#7a533a2e]">Phone</td>
                <td className="px-4 py-2 bg-[#fff1e6] border-b border-[#7a533a2e]">{savedData.phone}</td>
              </tr>
              <tr>
                <td className="w-2/5 px-4 py-2 font-bold text-[#6b4a34] bg-[#fff] border-b border-[#7a533a2e]">DOB</td>
                <td className="px-4 py-2 bg-[#fff1e6] border-b border-[#7a533a2e]">{savedData.dob}</td>
              </tr>
              <tr>
                <td className="w-2/5 px-4 py-2 font-bold text-[#6b4a34] bg-[#fff] border-b border-[#7a533a2e]">Gender</td>
                <td className="px-4 py-2 bg-[#fff1e6] border-b border-[#7a533a2e]">{savedData.gender}</td>
              </tr>
              <tr>
                <td className="w-2/5 px-4 py-2 font-bold text-[#6b4a34] bg-[#fff]">Address</td>
                <td className="px-4 py-2 bg-[#fff1e6]">{savedData.address}</td>
              </tr>
            </tbody>
          </table>

          <div className="flex gap-3 mt-4">
            <button
              onClick={handleEdit}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full font-extrabold text-white bg-gradient-to-b from-[#6fcf97] to-[#4caf50] shadow-[0_8px_18px_rgba(76,175,80,0.28)] transition hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full font-extrabold text-white bg-gradient-to-b from-[#ff7676] to-[#f44336] shadow-[0_8px_18px_rgba(244,67,54,0.28)] transition hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
