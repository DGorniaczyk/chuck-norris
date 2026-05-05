import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";

type Joke = {
  id: number;
  content: string;
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"random" | "my" | "add">("random");
  const [impersonate, setImpersonate] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [joke, setJoke] = useState("");
  const [myJokes, setMyJokes] = useState<Joke[]>([]);
  const [newJoke, setNewJoke] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (activeTab === "random") {
      fetchRandomJoke();
    }
    if (activeTab === "my") {
      fetchMyJokes();
    }
  }, [activeTab]);

  const fetchCategories = async () => {
    try {
      const res = await api.get<string[]>("/jokes/categories");
      setCategories(res.data ?? []);
      if (res.data?.length) {
        setCategory(res.data[0]);
      }
    } catch (err) {
      setMessage("Unable to load joke categories.");
    }
  };

  const fetchRandomJoke = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await api.get("/jokes", {
        params: { impersonate, category },
      });
      setJoke(res.data?.value ?? res.data ?? "No joke returned.");
    } catch (err) {
      setJoke("");
      setMessage("Could not load a joke. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchMyJokes = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await api.get("/jokes/my");
      setMyJokes(res.data ?? []);
    } catch (err) {
      setMyJokes([]);
      setMessage("Could not load your jokes.");
    } finally {
      setLoading(false);
    }
  };

  const saveCurrentJoke = async () => {
    if (!joke) return;
    setLoading(true);
    setMessage("");

    try {
      await api.post("/jokes", { content: joke });
    } catch (err) {
      setMessage("Unable to save joke.");
    } finally {
      setLoading(false);
    }
  };

  const createNewJoke = async () => {
    if (!newJoke.trim()) {
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await api.post("/jokes", { content: newJoke.trim() });
      setNewJoke("");
      setMessage("Your joke was added successfully!");
      setActiveTab("my");
      fetchMyJokes();
    } catch (err) {
      setMessage("Unable to save your joke.");
    } finally {
      setLoading(false);
    }
  };

  const deleteJoke = async (id: number) => {
    setLoading(true);
    setMessage("");

    try {
      await api.delete(`/jokes/${id}`);
      setMyJokes((current) => current.filter((j) => j.id !== id));
    } catch (err) {
      setMessage("Unable to delete joke.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#5b64b4] px-6 py-10">
      <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-[30px] bg-[#52556f] p-8 text-white shadow-lg">
          <div className="mb-10 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl">
                  <img
            src="https://www.svgrepo.com/show/188692/joke.svg"
            className="w-12 h-12"
          />
            </div>
          </div>

          <nav className="space-y-4">
            <button
              onClick={() => setActiveTab("random")}
              className={`block w-full rounded-[18px] px-5 py-4 text-left text-sm uppercase tracking-[0.2em] transition ${
                activeTab === "random"
                  ? "bg-white text-[#5b64b4]"
                  : "bg-white/5 text-white hover:bg-white/20"
              }`}
            >
              Random Joke
            </button>
            <button
              onClick={() => setActiveTab("my")}
              className={`block w-full rounded-[18px] px-5 py-4 text-left text-sm uppercase tracking-[0.2em] transition ${
                activeTab === "my"
                  ? "bg-white text-[#5b64b4]"
                  : "bg-white/5 text-white hover:bg-white/20"
              }`}
            >
              My Jokes
            </button>
            <button
              onClick={() => setActiveTab("add")}
              className={`block w-full rounded-[18px] px-5 py-4 text-left text-sm uppercase tracking-[0.2em] transition ${
                activeTab === "add"
                  ? "bg-white text-[#5b64b4]"
                  : "bg-white/5 text-white hover:bg-white/20"
              }`}
            >
              Add Joke
            </button>
          </nav>

          <button
            onClick={handleLogout}
            className="mt-12 w-full rounded-[18px] bg-white px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#5b64b4] transition hover:bg-white/90"
          >
            Log Out
          </button>

          <p className="mt-10 text-center text-[11px] uppercase tracking-[0.3em] text-white/50">
            made with Chuck by Chuck - 2024
          </p>
        </aside>

<main className="rounded-[32px] bg-white p-10 shadow-2xl h-[calc(100vh-80px)] flex flex-col">


  <div className="shrink-0 border-b border-slate-200 pb-6 flex flex-col gap-4">

    <h1 className="text-3xl font-bold text-slate-900">
      {activeTab === "random"
        ? "Chucking around..."
        : activeTab === "my"
        ? "My jokes List"
        : "Add Joke"}
    </h1>


    <div className="h-12 flex items-center">
      {message && (
        <div className="w-full rounded-2xl border border-[#e8e8ff] bg-[#f7f5ff] px-5 py-2 text-sm text-[#4f46e5]">
          {message}
        </div>
      )}
    </div>

  </div>


  <div className="flex-1 min-h-0 pt-6">


    {activeTab === "random" && (
      <section className="h-full flex flex-col gap-6">


        <div className="h-[240px] overflow-y-auto flex items-center justify-center text-center rounded-[30px] border border-slate-200 bg-gradient-to-br from-white to-[#f6f7ff] p-6 shadow-md">

          <p className="text-lg text-slate-700 break-words">
            {loading
              ? "Loading joke..."
              : joke || "Press button to get a joke"}
          </p>

        </div>


        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">

          <label className="space-y-2 text-sm text-slate-500">
            Impersonate
            <input
              value={impersonate}
              onChange={(e) => setImpersonate(e.target.value)}
              className="w-full rounded-[16px] border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#5b64b4]"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-500">
            Category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-[16px] border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#5b64b4]"
              disabled={!categories.length}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

        </div>


        <div className="flex flex-col md:flex-row gap-4 mt-auto">

          <button
            onClick={fetchRandomJoke}
            disabled={loading || !category}
            className="h-14 rounded-[16px] bg-[#5b64b4] px-6 text-sm font-semibold uppercase text-white hover:bg-[#464f95] disabled:opacity-60"
          >
            Draw a {impersonate || "Chuck"} joke
          </button>

          <button
            onClick={saveCurrentJoke}
            disabled={!joke || loading}
            className="h-14 rounded-[16px] bg-[#e84a8f] px-6 text-sm font-semibold uppercase text-white hover:bg-[#d7357d] disabled:opacity-60"
          >
            Save this joke
          </button>

        </div>

      </section>
    )}

    {activeTab === "my" && (
      <section className="space-y-4">
        {myJokes.map((j) => (
          <div
            key={j.id}
            className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex justify-between gap-4">
              <p className="text-slate-800">{j.content}</p>

              <button
                onClick={() => deleteJoke(j.id)}
                className="text-xs uppercase text-[#e84a8f]"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>
    )}

    {activeTab === "add" && (
      <section className="space-y-6">

        <textarea
          value={newJoke}
          onChange={(e) => setNewJoke(e.target.value)}
          rows={6}
          className="w-full rounded-[24px] border border-slate-200 p-4"
          placeholder="Type your joke here..."
        />

        <button
          onClick={createNewJoke}
          className="w-full h-14 rounded-[16px] bg-[#e84a8f] text-white uppercase font-semibold"
        >
          Save this joke
        </button>

      </section>
    )}

  </div>
</main>
      </div>
    </div>
  );
}
