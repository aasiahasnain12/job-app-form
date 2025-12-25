const API_URL = import.meta.env.VITE_API_URL;
import { useForm } from "react-hook-form";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${API_URL}/apply-job`,{
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.text();
      alert(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-xl shadow-lg w-[350px]"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">
          Job Application
        </h2>

        <input
          {...register("name", { required: true, maxLength:30,
            minLength:3
           })}
          placeholder="Full Name"
          className="w-full border p-2 mb-2"
        />
         {errors.name && <span className="text-red-500 text-sm mt-0">Name must be between 3 to 30 characters</span>}
        <input
          {...register("email", { required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    })}
          placeholder="Email"
          className="w-full border p-2 mb-2"
        />
           {errors.email && <span className="text-red-500 text-sm mt-0">Enter a valid Email</span>}
        <input
          {...register("skills", { required: true })}
          placeholder="Skills"
          className="w-full border p-2 mb-2"
        />

        <input
          type="number"
          {...register("experience", { required: true })}
          placeholder="Experience (years)"
          className="w-full border p-2 mb-2"
        />

        <input
          {...register("resume", { required: true })}
          placeholder="Resume link"
          className="w-full border p-2 mb-4"
        />

        <button className="w-full bg-indigo-600 text-white p-2 rounded">
          Apply
        </button>
      </form>
    </div>
  );
}

export default App;
