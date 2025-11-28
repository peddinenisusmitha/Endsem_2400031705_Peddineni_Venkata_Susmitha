import React, { useEffect, useState } from "react";
import "./BirthdayReminder.css";

function BirthdayReminder() {
  const [students, setStudents] = useState([
    { id: 1, name: "Sanhitha", dob: "2003-11-28" },
    { id: 2, name: "Karthik", dob: "2003-05-10" },
    { id: 3, name: "Anjali", dob: "2003-11-28" },
    { id: 4, name: "Rishi", dob: "2003-12-01" }
  ]);

  const [todayBirthdays, setTodayBirthdays] = useState([]);
  const [search, setSearch] = useState("");

  const [newName, setNewName] = useState("");
  const [newDob, setNewDob] = useState("");

  // ---------------------------
  // Toast Notification Function
  // ---------------------------
  const showToast = (msg) => {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = msg;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 100);

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  // ---------------------------
  // Calculate Age
  // ---------------------------
  const calculateAge = (dob) => {
    const birth = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  };

  // ---------------------------
  // Birthday Countdown
  // ---------------------------
  const getCountdown = (dob) => {
    const today = new Date();
    const birthDate = new Date(dob);

    birthDate.setFullYear(today.getFullYear());
    if (birthDate < today) birthDate.setFullYear(today.getFullYear() + 1);

    return Math.ceil((birthDate - today) / (1000 * 60 * 60 * 24));
  };

  // ---------------------------
  // Check Today Birthdays (ALERT + TOAST)
  // ---------------------------
  useEffect(() => {
    const today = new Date();
    const d = today.getDate();
    const m = today.getMonth() + 1;

    const matching = students.filter((s) => {
      const dob = new Date(s.dob);
      return dob.getDate() === d && dob.getMonth() + 1 === m;
    });

    setTodayBirthdays(matching);

    // SHOW ALERT and TOAST for each birthday student
    matching.forEach((s) => {
      alert(`🎉 Today is ${s.name}'s Birthday! 🎂`);
      showToast(`🎉 Today is ${s.name}'s Birthday!`);
    });
  }, [students]);

  // ---------------------------
  // Add New Student
  // ---------------------------
  const addStudent = (e) => {
    e.preventDefault();

    if (!newName || !newDob) {
      showToast("⚠ Please fill all fields!");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      name: newName,
      dob: newDob
    };

    setStudents([...students, newStudent]);
    showToast(`✅ Added ${newName} successfully!`);

    setNewName("");
    setNewDob("");
  };

  return (
    <div className="container">
      <h2>🎂 Student Birthday Reminder</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search student..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add Student Form */}
      <form className="add-form" onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Student Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="date"
          value={newDob}
          onChange={(e) => setNewDob(e.target.value)}
        />
        <button type="submit">Add Student</button>
      </form>

      <h3>📅 All Students</h3>
      <ul className="student-list">
        {students
          .filter((s) =>
            s.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((s) => (
            <li key={s.id}>
              <div>
                <span className="name">{s.name}</span>
                <span className="dob">{s.dob}</span>
              </div>

              <div className="extra">
                🎈 Age: {calculateAge(s.dob)}  
                ⏳ Countdown: {getCountdown(s.dob)} days
              </div>
            </li>
          ))}
      </ul>

      <h3>🎉 Birthdays Today</h3>
      {todayBirthdays.length === 0 ? (
        <p className="no-birthday">No birthdays today.</p>
      ) : (
        <ul className="today-list">
          {todayBirthdays.map((s) => (
            <li key={s.id}>{s.name} 🎂</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BirthdayReminder;
