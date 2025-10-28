// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// const Registration = () => {
//   const [userData, setUserData] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });
//   const handelSubmit=async(e)=>{
//   e.preventDefault()
//   try {
//   const response = await fetch('https://api.freeapi.app/api/v1/users/register', {
//   method: 'POST',
//   headers: {accept: 'application/json', 'content-type': 'application/json'},
//   body: JSON.stringify(userData)
// });
//   const data = await response.json();
//     toast.success(data.message, {
//         position: "top-right",
//         autoClose: 5000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//       });
//   console.log(data);
// } catch (error) {
//   console.error(error);
// }
//   }
  
//   return (
//     <div>
//         <ToastContainer></ToastContainer>
//       <form onSubmit={handelSubmit}>
//         <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto lg:py-0">
//           <div className="w-full bg-white rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0">
//             <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
//               <p className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
//                 Create an account
//               </p>
//               <div>
//                 <label className="block mb-2 text-sm font-medium text-gray-900">
//                   Your username
//                 </label>
//                 <input
//                 value={userData.username}
//                 onChange={(e)=>
//                 setUserData({...userData,username:e.target.value})
//                 }
//                   placeholder="JohnDoe"
//                   className="bg-gray-50 border  border-gray-300 text-gray-900 sm:text-sm rounded-lg block w-full p-2.5"
//                   id="username"
//                   type="text"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-2 text-sm font-medium text-gray-900">
//                   email
//                 </label>
//                 <input
//                  value={userData.email}
//                  onChange={(e)=>
//                     setUserData({...userData,email:e.target.value})
//                  }
//                   className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg block w-full p-2.5"
//                   placeholder="abc@gmail.com"
//                   id="email"
//                   type="email"
//                 />
//               </div>
//               <div>
//                 <label className="block mb-2 text-sm font-medium text-gray-900">
//                    password
//                 </label>
//                 <input
//                 value={userData.password}
//                 onChange={(e)=>
//                 setUserData({...userData,password:e.target.value})
//                 }
//                   className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg block w-full p-2.5"
//                   placeholder="••••••••"
//                   id="Password"
//                   type="password"
//                 />
//               </div>
//               <div className="flex items-start">
//                 <div className="ml-3 text-sm"></div>
//               </div>
//               <button
//                 className="w-full bg-blue-500 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center focus:ring-blue-800 text-white"
//                 type="submit"
//               >
//                 Create an account
//               </button>
//               <Link to={"/login"}>login</Link>
//             </div>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Registration;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // 👈 Import useNavigate
import { toast, ToastContainer } from "react-toastify";

const Registration = () => {
  const navigate = useNavigate(); // 👈 initialize navigate
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handelSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('https://api.freeapi.app/api/v1/users/register', {
        method: 'POST',
        headers: { 
          accept: 'application/json', 
          'content-type': 'application/json' 
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) { // ✅ success hole navigate korbe
        toast.success(data.message || "Registration successful!", {
          position: "top-right",
          autoClose: 3000,
        });

        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else {
        toast.error(data.message || "Registration failed!", {
          position: "top-right",
          autoClose: 5000,
        });
      }

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div>
      <ToastContainer />
      <form onSubmit={handelSubmit}>
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto lg:py-0">
          <div className="w-full bg-white rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <p className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl">
                Create an account
              </p>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-900">
                  Your username
                </label>
                <input
                  value={userData.username}
                  onChange={(e) => setUserData({ ...userData, username: e.target.value })}
                  placeholder="JohnDoe"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg block w-full p-2.5"
                  id="username"
                  type="text"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-900">
                  Email
                </label>
                <input
                  value={userData.email}
                  onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                  placeholder="abc@gmail.com"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg block w-full p-2.5"
                  id="email"
                  type="email"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-900">
                  Password
                </label>
                <input
                  value={userData.password}
                  onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                  placeholder="••••••••"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg block w-full p-2.5"
                  id="Password"
                  type="password"
                />
              </div>

              <button
                className="w-full bg-blue-500 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center text-white"
                type="submit"
              >
                Create an account
              </button>

              <Link to={"/login"}>Already have an account? Login</Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Registration;
