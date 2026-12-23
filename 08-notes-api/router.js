import { getNotes, saveNotes } from "./notes.storage.js";
import { validateNote, validateNoteUpdate } from "./notes.validation.js";

export async function router(req, res) {
  res.setHeader("Content-Type", "application/json");

  const url = new URL(req.url, `http://${req.headers.host}`);

  // GET /notes
  if (req.method === "GET" && url.pathname === "/notes") {
    const notes = await getNotes();

    res.statusCode = 200;
    res.end(JSON.stringify(notes));
  }

  // GET /notes/:id
  else if (req.method === "GET" && /^\/notes\/\d+$/.test(url.pathname)) {
    const id = Number(url.pathname.split("/")[2]);

    const notes = await getNotes();

    const note = notes.find((note) => note.id === id);

    if (!note) {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Note Not Found" }));
      return;
    }

    res.statusCode = 200;
    res.end(JSON.stringify(note));
  }

  // POST /notes
  else if (req.method === "POST" && url.pathname === "/notes") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", async () => {
      try {
        const parsedBody = JSON.parse(body);

        const errors = validateNote(parsedBody);

        if (Object.keys(errors).length > 0) {
          res.statusCode = 400;
          res.end(JSON.stringify({ errors }));
          return;
        }

        const notes = await getNotes();

        const newId = notes.length
          ? Math.max(...notes.map((note) => note.id)) + 1
          : 1;

        const newNote = {
          id: newId,
          title: parsedBody.title,
          content: parsedBody.content,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        notes.push(newNote);

        await saveNotes(notes);

        res.statusCode = 201;
        res.end(JSON.stringify(newNote));
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  }

  // PATCH /notes/:id
  else if (req.method === "PATCH" && /^\/notes\/\d+$/.test(url.pathname)) {
    const id = Number(url.pathname.split("/")[2]);

    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", async () => {
      try {
        const parsedBody = JSON.parse(body);

        const errors = validateNoteUpdate(parsedBody);

        if (Object.keys(errors).length > 0) {
          res.statusCode = 400;
          res.end(JSON.stringify({ errors }));
          return;
        }

        const notes = await getNotes();

        const note = notes.find((note) => note.id === id);

        if (!note) {
          res.statusCode = 404;
          res.end(JSON.stringify({ error: "Note Not Found" }));
          return;
        }

        if ("title" in parsedBody) {
          note.title = parsedBody.title;
        }

        if ("content" in parsedBody) {
          note.content = parsedBody.content;
        }

        note.updatedAt = new Date().toISOString();

        await saveNotes(notes);

        res.statusCode = 200;
        res.end(JSON.stringify(note));
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  }

  // DELETE /notes/:id
  else if (req.method === "DELETE" && /^\/notes\/\d+$/.test(url.pathname)) {
    const id = Number(url.pathname.split("/")[2]);

    const notes = await getNotes();

    const noteIndex = notes.findIndex((note) => note.id === id);

    if (noteIndex === -1) {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Note Not Found" }));
      return;
    }

    notes.splice(noteIndex, 1);

    await saveNotes(notes);

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        message: "Note deleted successfully",
      }),
    );
  }

  // 405 Method Not Allowed
  else if (url.pathname === "/notes" || /^\/notes\/\d+$/.test(url.pathname)) {
    res.statusCode = 405;

    res.setHeader(
      "Allow",
      url.pathname === "/notes" ? "GET, POST" : "GET, PATCH, DELETE",
    );

    res.end(
      JSON.stringify({
        error: "Method Not Allowed",
      }),
    );
  }

  // 404 Not Found
  else {
    res.statusCode = 404;

    res.end(
      JSON.stringify({
        error: "Not Found",
      }),
    );
  }
}
