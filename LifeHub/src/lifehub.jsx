
import "./App.css"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function LifeHub() {

  const [noteInput, setNoteInput] = useState("")
  const [notes, setNotes] = useState([])

  const [taskInput, setTaskInput] = useState("")
  const [tasks, setTasks] = useState([])

  const [seconds, setSeconds] = useState(1500)
  const [isRunning, setIsRunning] = useState(false)

useEffect(() => {

  let interval = null

  if (isRunning && seconds > 0) {

    interval = setInterval(() => {

      setSeconds(prev => prev - 1)

    }, 1000)

  }

  return () => clearInterval(interval)

}, [isRunning, seconds])

useEffect(() => {

  fetch("https://cahayaproject.page.gd/lifehub-api/get_notes.php")
    .then(res => res.json())
    .then(data => {

      const formatted = data.map(note => ({
        id: note.id,
        text: note.content
      }))

      setNotes(formatted)

    })

}, [])

useEffect(() => {

  fetch("https://cahayaproject.page.gd/lifehub-api/get_tasks.php")
    .then(res => res.json())
    .then(data => {

      const formatted = data.map(task => ({
        id: task.id,
        text: task.content,
        completed: task.completed == 1
      }))

      setTasks(formatted)

    })

}, [])

const addNote = async () => {

  if (!noteInput.trim()) return

  try {

    const response = await fetch(
      "https://cahayaproject.page.gd/lifehub-api/add_note.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: noteInput,
        }),
      }
    )

    const text = await response.text()

console.log(text)

const data = JSON.parse(text)

    if (data.status === "success") {

      setNotes([
        {
          id: Date.now(),
          text: noteInput,
        },
        ...notes,
      ])

      setNoteInput("")

      alert("Catatan berhasil disimpan!")

    } else {
      alert("Gagal simpan ke database")
    }

  } catch (error) {

    console.log(error)

    alert("Server PHP error")

  }
}

  const deleteNote = async (id) => {

  try {

    await fetch(
      "https://cahayaproject.page.gd/lifehub-api/delete_note.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: id,
        }),
      }
    )

    setNotes(notes.filter((note) => note.id !== id))

  } catch (error) {

    console.log(error)

  }
}

  const addTask = async () => {

  if (!taskInput.trim()) return

  try {

    const response = await fetch(
      "https://cahayaproject.page.gd/lifehub-api/add_task.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: taskInput,
        }),
      }
    )

    const data = await response.json()

    if (data.status === "success") {

      setTasks([
        {
          id: Date.now(),
          text: taskInput,
          completed: false,
        },
        ...tasks,
      ])

      setTaskInput("")

    } else {

      alert("Gagal tambah task")

    }

  } catch (error) {

    console.log(error)

    alert("Server error")

  }
}

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  const deleteTask = async (id) => {

  try {

    await fetch(
      "https://cahayaproject.page.gd/lifehub-api/delete_task.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: id,
        }),
      }
    )

    setTasks(tasks.filter((task) => task.id !== id))

  } catch (error) {

    console.log(error)

    alert("Gagal hapus task")

  }
}

  const formatTime = () => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-pink-100 via-pink-50 to-blue-100 text-gray-800 relative font-sans">

      {/* BACKGROUND ANIMATION */}
      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="w-[400px] h-[400px] bg-pink-300/30 blur-3xl rounded-full absolute -top-32 -left-32"
      />

      <motion.div
        animate={{
          x: [0, -60, 0],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="w-[450px] h-[450px] bg-blue-300/30 blur-3xl rounded-full absolute bottom-0 right-0"
      />

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/40 border-b border-white/20">

        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-pink-400 to-blue-400 flex items-center justify-center text-white font-bold text-xl shadow-xl">
              L
            </div>

            <h1 className="text-2xl font-bold">
              LifeHub
            </h1>

          </div>

          <nav className="hidden md:flex gap-8 font-medium">
            <a href="#home" className="hover:text-blue-500 transition">Home</a>
            <a href="#dashboard" className="hover:text-blue-500 transition">Dashboard</a>
            <a href="#notes" className="hover:text-blue-500 transition">Notes</a>
            <a href="#tasks" className="hover:text-blue-500 transition">Tasks</a>
          </nav>

          <button className="px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-400 to-blue-400 text-white font-semibold shadow-lg hover:scale-105 transition">
            Get Started
          </button>

        </div>

      </header>

      {/* HERO */}
      <section id="home" className="pt-44 pb-24 px-6 relative z-10">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div>

            <p className="text-blue-500 font-semibold tracking-wide mb-5">
              Your Daily Productivity Companion
            </p>

            <h1 className="text-6xl md:text-7xl font-extrabold leading-tight mb-8">
              Organize

              <span className="block bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                Learn
              </span>

              Grow
            </h1>

            <p className="text-lg text-gray-600 leading-9 max-w-xl">
              LifeHub membantu kamu mengatur hidup,
              mencatat ide, fokus belajar, dan menyusun
              aktivitas harian dengan tampilan modern
              aesthetic yang nyaman digunakan setiap hari.
            </p>

            <div className="flex gap-5 mt-10">

              <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-400 to-blue-400 text-white font-semibold shadow-xl hover:scale-105 transition">
                Start Productivity
              </button>

              <button className="px-8 py-4 rounded-2xl bg-white/70 backdrop-blur-lg border border-white/40 hover:scale-105 transition font-semibold">
                Explore
              </button>

            </div>

          </div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="bg-white/60 backdrop-blur-2xl border border-white/30 rounded-[40px] p-7 shadow-2xl"
          >

            <div className="flex gap-2 mb-5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>

            <div className="bg-gradient-to-r from-pink-400 to-blue-400 rounded-3xl p-6 text-white mb-5 shadow-lg">
              <h2 className="text-xl font-bold mb-3">
                Daily Progress
              </h2>

              <div className="w-full h-4 rounded-full bg-white/30 overflow-hidden">
                <div className="w-[85%] h-full bg-white rounded-full"></div>
              </div>

              <p className="mt-3 text-sm">
                You're doing amazing today ✨
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-pink-100 rounded-3xl p-5">
                <h3 className="font-bold text-lg">Notes</h3>
                <p className="text-sm text-gray-500 mt-2">{notes.length} saved</p>
              </div>

              <div className="bg-blue-100 rounded-3xl p-5">
                <h3 className="font-bold text-lg">Tasks</h3>
                <p className="text-sm text-gray-500 mt-2">{tasks.length} active</p>
              </div>

              <div className="bg-purple-100 rounded-3xl p-5">
                <h3 className="font-bold text-lg">Focus</h3>
                <p className="text-sm text-gray-500 mt-2">Pomodoro mode</p>
              </div>

              <div className="bg-yellow-100 rounded-3xl p-5">
                <h3 className="font-bold text-lg">Mood</h3>
                <p className="text-sm text-gray-500 mt-2">Happy & Productive</p>
              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 pb-24 relative z-10">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/60 backdrop-blur-2xl border border-white/30 rounded-[40px] p-10 shadow-2xl"
          >

            <p className="text-blue-500 font-semibold tracking-wide mb-4">
              ABOUT LIFEHUB
            </p>

            <h2 className="text-5xl font-extrabold leading-tight mb-6">
              Productivity Website
              <span className="block bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                For Real Life
              </span>
            </h2>

            <p className="text-gray-600 leading-9 text-lg">
              LifeHub adalah website modern yang dirancang
              untuk membantu pengguna mengatur kehidupan
              sehari-hari menjadi lebih produktif, fokus,
              dan terorganisir.
            </p>

            <p className="text-gray-600 leading-9 text-lg mt-5">
              Dengan tampilan aesthetic pink & blue,
              animasi modern, dan fitur interaktif,
              LifeHub memberikan pengalaman yang nyaman,
              relaxing, dan menyenangkan saat digunakan.
            </p>

            <button className="mt-8 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-400 to-blue-400 text-white font-semibold shadow-xl hover:scale-105 transition">
              Learn More
            </button>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-5"
          >

            <div className="bg-pink-100 rounded-[35px] p-8 shadow-xl">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-2xl font-bold mb-3">Smart Notes</h3>
              <p className="text-gray-600 leading-7">
                Simpan ide dan catatan penting tanpa batas.
              </p>
            </div>

            <div className="bg-blue-100 rounded-[35px] p-8 shadow-xl mt-10">
              <div className="text-5xl mb-4">⏰</div>
              <h3 className="text-2xl font-bold mb-3">Focus Mode</h3>
              <p className="text-gray-600 leading-7">
                Pomodoro timer untuk membantu fokus belajar.
              </p>
            </div>

            <div className="bg-purple-100 rounded-[35px] p-8 shadow-xl -mt-5">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-2xl font-bold mb-3">Task Planner</h3>
              <p className="text-gray-600 leading-7">
                Atur aktivitas harian dengan lebih rapi.
              </p>
            </div>

            <div className="bg-yellow-100 rounded-[35px] p-8 shadow-xl">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold mb-3">Aesthetic UI</h3>
              <p className="text-gray-600 leading-7">
                Tampilan modern yang calming dan elegant.
              </p>
            </div>

          </motion.div>

        </div>

      </section>

      {/* DASHBOARD */}
      <section id="dashboard" className="px-6 pb-24 relative z-10">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">

          {/* NOTES */}
          <div id="notes" className="bg-white/60 backdrop-blur-2xl border border-white/30 rounded-[35px] p-8 shadow-2xl">

            <div className="flex items-center gap-3 mb-6">
              <div className="text-4xl">📝</div>
              <h2 className="text-3xl font-bold">Daily Notes</h2>
            </div>

            <textarea
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Write your thoughts, ideas, or plans..."
              className="w-full h-36 bg-white/70 rounded-3xl p-5 outline-none resize-none border border-pink-100"
            />

            <button
              onClick={addNote}
              className="w-full mt-5 py-4 rounded-2xl bg-gradient-to-r from-pink-400 to-blue-400 text-white font-semibold hover:scale-105 transition"
            >
              Add Note
            </button>

            <div className="mt-6 space-y-4 max-h-[350px] overflow-auto pr-2">

              {notes.map((note) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl p-5 shadow-lg"
                >
                  <p className="text-gray-700 leading-7">
                    {note.text}
                  </p>

                  <button
                    onClick={() => deleteNote(note.id)}
                    className="mt-4 text-sm text-red-400 font-semibold"
                  >
                    Delete
                  </button>
                </motion.div>
              ))}

            </div>

          </div>

          {/* TIMER */}
          <div className="bg-white/60 backdrop-blur-2xl border border-white/30 rounded-[35px] p-8 shadow-2xl text-center">

            <div className="text-5xl mb-5">
              ⏰
            </div>

            <h2 className="text-3xl font-bold mb-10">
              Focus Timer
            </h2>

            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-64 h-64 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 mx-auto flex items-center justify-center shadow-2xl"
            >
              <div className="w-52 h-52 rounded-full bg-white flex items-center justify-center text-6xl font-extrabold text-gray-700">
                {formatTime()}
              </div>
            </motion.div>

            <div className="flex justify-center gap-4 mt-10">

              <button
                onClick={() => setIsRunning(true)}
                className="px-6 py-4 rounded-2xl bg-blue-400 text-white font-semibold hover:scale-105 transition"
              >
                Start
              </button>

              <button
                onClick={() => setIsRunning(false)}
                className="px-6 py-4 rounded-2xl bg-pink-400 text-white font-semibold hover:scale-105 transition"
              >
                Pause
              </button>

              <button
                onClick={() => {
                  setSeconds(1500)
                  setIsRunning(false)
                }}
                className="px-6 py-4 rounded-2xl bg-purple-400 text-white font-semibold hover:scale-105 transition"
              >
                Reset
              </button>

            </div>

          </div>

          {/* TASKS */}
          <div id="tasks" className="bg-white/60 backdrop-blur-2xl border border-white/30 rounded-[35px] p-8 shadow-2xl">

            <div className="flex items-center gap-3 mb-6">
              <div className="text-4xl">✅</div>
              <h2 className="text-3xl font-bold">Task Planner</h2>
            </div>

            <div className="flex gap-3">

              <input
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                type="text"
                placeholder="Add your task..."
                className="flex-1 bg-white/70 rounded-2xl p-4 outline-none border border-blue-100"
              />

              <button
                onClick={addTask}
                className="px-5 rounded-2xl bg-gradient-to-r from-pink-400 to-blue-400 text-white font-bold"
              >
                +
              </button>

            </div>

            <div className="mt-6 space-y-4 max-h-[450px] overflow-auto pr-2">

              {tasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-3xl p-5 flex justify-between items-center shadow-lg"
                >

                  <div className="flex items-center gap-4">

                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="w-5 h-5"
                    />

                    <p className={`${task.completed ? "line-through text-gray-400" : "text-gray-700"}`}>
                      {task.text}
                    </p>

                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-400 text-sm font-semibold"
                  >
                    Delete
                  </button>

                </motion.div>
              ))}

            </div>

          </div>

        </div>

      </section>

    </div>
  )
}
