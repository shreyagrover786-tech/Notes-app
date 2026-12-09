import {useState, useEffect} from "react";

function Notes() {
    const[note, setNote] = useState("");
    const[list, setList] = useState(() => {
        const saved = localStorage.getItem("myNotes")
        return saved ? JSON.parse(saved) : []
    });
    const[editIndex, setEditIndex] = useState(null);
    const[editText, setEditText] = useState("");
    const[search, setsearch] = useState("");
    const[color, setColor] = useState("lightyellow")
    const[dark, setDark] = useState(false)
    const[reminder, setReminder] = useState("");
    const[noteCategory, setNoteCategory] = useState("Personal");
    const[filterCategory, setFilterCategory] = useState("All");

    useEffect(() => {
        localStorage.setItem("myNotes", JSON.stringify(list))
    },[list])
    

    const add = () => {
        if (note.trim() === "") return;
        let now = new Date();
        let dateTime = now.toLocaleDateString("en-In") + " , " + now.toLocaleTimeString("em-In", {
            hour: "2-digit",
            minute: "2-digit",
        });
        let newNote = {text: note, time: dateTime, dateTime: dateTime, createdAt: now.getTime(), reminder: reminder, color: color, pinned: false, done: false, category: noteCategory};
        setList([...list, newNote]);
        setNote("");
        setReminder("");
    };
    const handleSort = (type) => {
        let sorted = [...list];
        if (type === "az") {
            sorted.sort((a,b) => a.text.localCompare(b.text));
        }
        if (type === "newest") {
            sorted.sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0));
        }
        if (type === "oldest") {
            sorted.sort((a,b) => (a.createdAt || 0) - (b.createdAt || 0));
        }
        setList(sorted);
    };
    const handleToggleDone = (id) => {
        setList(list.map(n => n.id === id ? {...n, done: !n.done} : n));
    };
    const handleDownload = () => {
        const data = list.map(n => `Note: ${n.text}\nTime: ${n.time}\nReminder: ${n.reminder || "No Reminder"}\nDone: ${n.done ? "Yes" : "No"}\n---`).join("\n");
        const blob = new Blob([data], {type: "text/plain"});
        const url = URL. createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "my-notes.txt";
        a.click();
        URL.revokeObjectURL(url);
    };
    useEffect(() => {
    const check = setInterval(() => {
        list.forEach((n) => {
            if (n.reminder && new Date(n.reminder) <= new Date()) {
                alert(`Reminder: ${n.text}`);
                n.reminder = "";
            }
        });
    }, 10000);
    return () => clearInterval(check);
}, [list]);
const filteredList = filterCategory === "All" ? list : list.filter(n => n.category === filterCategory);
    return (
        <div style={{backgroundColor:  dark ? "#1a1a1a" : "#f5f5f5", color: dark ? "white" : "black", textAlign: "center", minHeight: "100vh"}}>
            <button onClick={() => setDark(!dark)} style={{padding: "8px 15px", borderRadius: "20px", border: "none",cursor: "pointer", float: "right"}}>
                {dark ? "Light Mode" : "Dark Mode"}
            </button>
            <h1 style={{color: dark ? "white" : "black", textAlign: "center"}}>My Notes</h1>
            <p>Total Notes: {list.length}</p>
            <div style={{marginBottom: "5px"}}>
            <input
            placeholder="Search Note..."
            value={search}
            onChange={(e) => setsearch(e.target.value)}
            style={{padding:"10px", width: "300px", marginBottom: "20px"}}
            />
            </div>
            <select onChange={(e) => handleSort(e.target.value)} style={{padding: "10px", marginLeft: "10px"}}>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="az">A to Z</option>
            </select>
            <div>
                <button onClick={() => setFilterCategory("All")}>All</button>
                <button onClick={() => setFilterCategory("Personal")}>Personal</button>
                <button onClick={() => setFilterCategory("Study")}>Study</button>
                <button onClick={() => setFilterCategory("Work")}>Work</button>
            </div>
            <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write Note..."
            style={{padding: "10px", width: "300px"}}
            />
            <input
            type="datetime-local"
            value={reminder}
            onChange={(e) => setReminder(e.target.value)}
            style={{padding: "10px", marginLeft: "5px"}}
            />
            <select value={noteCategory} onChange={(e) => setNoteCategory(e.target.value)}>
                <option>Personal</option>
                <option>Study</option>
                <option>Work</option>
            </select>
            <button style={{backgroundColor: "yellow", width: "30px", height: "30px", borderRadius: "50%"}} onClick={() => setColor("yellow")}></button>
                  <button style={{backgroundColor: "lightpink", width: "30px", height: "30px", borderRadius: "50%"}} onClick={() => setColor("lightpink")}></button>
                          <button style={{backgroundColor: "lightgreen", width: "30px", height: "30px", borderRadius: "50%"}} onClick={() => setColor("lightgreen")}></button>
                                  <button style={{backgroundColor: "lightblue", width: "30px", height: "30px", borderRadius: "50%"}} onClick={() => setColor("lightblue")}></button>
            <button onClick={add} style={{padding: "10px", marginLeft: "5px", background: "green", color: "white"}}>
                Add
                </button>
                <button onClick={() => {
                    if (window.confirm("Do you want to delete all the notes?")) {
                        setList([]);
                        localStorage.removeItem("notes");
                    }
                }} style={{backgroundColor: "red", color: "white", border: "none", padding: "10px", borderRadius: "10px", cursor: "pointer", marginLeft: "10px"}}>
                    Delete All
                </button>
                <button onClick={handleDownload}>Download Notes</button>
                <div>
                    <div style={{display: "flex", flexWrap: "wrap", gap: "15px", justifyContent: "center"}}>
                {filteredList.map((n, i) => {
                    const realIndex = list.indexOf(n);
                    return (
                        <div 
                        key={realIndex}
                    style={{backgroundColor: n.color, borderRadius: "12px", padding: "10px", margin: "10px auto", width: "300px", boxShadow: "0 2px 8px rgba(0,0,0,0.2" }}>
                    

                        {editIndex === realIndex ? (
                        <div>
                        <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        />    
                        <button onClick={() => {
                            const newList = [...list];
                            const realIndex = list.indexOf(n);
                            newList[realIndex] = {...newList[realIndex], text: editText};
                            setList(newList);
                            setEditIndex(null);
                        }}>Save</button>
                        </div>
                        ) : (
                            <>
                            <input
                            type="checkbox"
                            checked={n.done}
                            onChange={() => handleToggleDone(n.id)}
                            />
                            <p style={{textDecoration: n.done ? "line-through" : "none", opacity: n.done ? 0.5 : 1}}>{n.text}</p>
                            <small style={{color: "gray", fontSize: "12px"}}>{n.time}</small>
                            <br />
                            {n.reminder && <p>⏰ Reminder: {new Date(n.reminder).toLocaleString("en-IN")}</p>}
                            <br />
                            <button
                            onClick={() => {
                                setEditIndex(i);
                                setEditText(n.text);
                            }}
                            style={{marginTop: "5px"}}
                            >
                                Edit
                            </button>
                            <button onClick={() => {
                                navigator.clipboard.writeText(n.text)
                                alert("Copied!")
                            }}>Copy</button>
                            <button onClick={() => {
                                const realIndex = list.indexOf(n);
                                const newList = [...list];
                                newList[realIndex] = { ...newList[realIndex], pinned: !newList[realIndex].pinned};
                                setList(newList);
                            }}>
                                {n.pinned ? "📌" : "📍"}
                            </button>
                            <button
                            onClick={() => {
                                const realIndex = list.indexOf(n);
                                const newList = [...list];
                                newList.splice(realIndex, 1);
                                setList(newList);
                            }}
                            style={{background: "red", color: "white", marginLeft: "10px"}}>
                                X
                            </button>
                        
                            </>
                        )}
                        
                        </div>
                    );
                })}
                </div>
                   </div>
                </div>
    
            );
}

export default Notes;