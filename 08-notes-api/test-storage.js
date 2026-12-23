import { getNotes, saveNotes } from "./notes.storage.js";

// Read notes
const notes = await getNotes();

console.log("Original notes:");
console.log(notes);

//  Add a new note
notes.push({
  id: 1,
  title: "Learning Node.js",
  content: "Understanding HTTP APIs",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

//  Save notes
await saveNotes(notes);

console.log("Notes saved successfully!");

// Read again to verify
const savedNotes = await getNotes();

console.log("Saved notes:");
console.log(savedNotes);
