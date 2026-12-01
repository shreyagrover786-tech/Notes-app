import {useState} from "react";

function Notes() {
    const[note, setNote] = useState("");
    const[list, setList] = useState([]);
    const[editIndex, setEditIndex] = useState(null);
    const[editText, setEditText] = useState("");
    const[search, setsearch] = useState("");
    const[color, setColor] = useState("lightyellow")

    const filteredList = list.filter((n) => 
        n.text.toLowerCase().includes(search.toLowerCase())
    );

    const add = () => {
        if (note.trim() === "") return;
        let now = new Date();
        let dateTime = now.toLocaleDateString("en-In") + " , " + now.toLocaleTimeString("em-In", {
            hour: "2-digit",
            minute: "2-digit",
        });
        let newNote = {text: note, time: dateTime, color: color};
        setList([...list, newNote]);
        setNote("");
    };
    return (
        <div style={{textAlign: "center", padding: "20px", marginBottom: "20px"}}>
            <h1 style={{color: "purple", textAlign: "center"}}>My Notes</h1>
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
                <button onClick={() =>setList([])} style={{padding: "10px", marginLeft: "5px", background: "red", color: "white"}}>
                    Delete
                </button>
                <div>
                {filteredList.map((n, i) => {
                    const realIndex = list.indexOf(n);
                    return (
                        <div 
                        key={realIndex}
                    style={{backgroundColor: n.color, border: "1px solid black", padding: "10px", margin: "10px auto", width: "300px", textAlign: "left" }}>
                    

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
                            <p style={{margin: "0"}}>{n.text}</p>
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
    
            );
}
export default Notes;