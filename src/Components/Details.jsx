import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Details = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ naam: "", age: "" });
    const [Error, setError] = useState({ code: "red", msg: "" });

    const inputChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch('http://localhost:5137', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            const serverRes = await res.json();
            if (res.ok) {
                setError({ code: "green", msg: serverRes.msg })
                setTimeout(() => {
                    navigate(serverRes.to, {
                        state: {user: formData}
                    });
                }, 1000);
            }
            else {
                setError({ code: "red", msg: serverRes.msg })
            }
        } catch (error) {
            console.error(error)
        }

    };

    return ( 
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 px-4">
            <div className="w-full max-w-md">
                <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-8 sm:p-10">
                    <h1 className="text-center text-3xl font-semibold text-white tracking-tight">
                        Useless Details
                    </h1>
                    <p className="text-center text-sm text-slate-300 mt-2">
                        Tell us who you are (kinda).
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        {/* Name */}
                        <div className="space-y-1">``
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-slate-200"
                            >
                                Name
                            </label>
                            <input
                                onChange={inputChange}
                                value={formData.naam}
                                type="text"
                                name="naam"
                                id="naam"
                                placeholder="Enter your name"
                                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
                            />
                        </div>

                        {/* Age */}
                        <div className="space-y-1">
                            <label
                                htmlFor="age"
                                className="block text-sm font-medium text-slate-200"
                            >
                                Age
                            </label>
                            <input
                                onChange={inputChange}
                                value={formData.age}
                                type="number"
                                name="age"
                                id="age"
                                placeholder="Enter your age"
                                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none
             focus:ring-2 focus:ring-amber-400 focus:border-transparent transition
             appearance-none"
                            />
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full mt-3 inline-flex items-center justify-center rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 active:scale-[0.98] transition"
                        >
                            Let's Chat
                        </button>
                    </form>

                    {Error.msg && (
                        <p
                            className={`mt-4 text-center text-sm font-medium ${Error.code === "green" ? "text-emerald-400" : "text-red-400"
                                }`}
                        >
                            {Error.msg}
                        </p>
                    )}

                    {/* Live preview */}
                    <div className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-300">
                        <p className="mb-1 font-medium text-slate-200">Preview:</p>
                        <p>
                            Name:{" "}
                            <span className="font-semibold text-emerald-300">
                                {formData.naam || "—"}
                            </span>
                        </p>
                        <p>
                            Age:{" "}
                            <span className="font-semibold text-amber-300">
                                {formData.age || "—"}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Details;
