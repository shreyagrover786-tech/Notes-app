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

    useEffect(() => {
        localStorage.setItem("myNotes", JSON.stringify(list))
    },[list])

    const filteredList = list.filter((n) => 
        n.text.toLowerCase().includes(search.toLowerCase())
    ).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    const add = () => {
        if (note.trim() === "") return;
        let now = new Date();
        let dateTime = now.toLocaleDateString("en-In") + " , " + now.toLocaleTimeString("em-In", {
            hour: "2-digit",
            minute: "2-digit",
        });
        let newNote = {text: note, time: dateTime, color: color, pinned: false};
        setList([...list, newNote]);
        setNote("");
    };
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
            
            <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write Note..."
            style={{padding: "10px", width: "300px"}}
            />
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
                            <p style={{color: "black", fontWeight: "bold"}}>{n.text}</p>
                            <small style={{color: "gray", fontSize: "12px"}}>{n.time}</small>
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