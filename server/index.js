import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Data file path
const dataPath = join(__dirname, 'data', 'notes.json');

// Ensure data directory exists
if (!fs.existsSync(join(__dirname, 'data'))) {
  fs.mkdirSync(join(__dirname, 'data'), { recursive: true });
}

// Initialize notes file if it doesn't exist
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, JSON.stringify([], null, 2));
}

// Helper function to read notes
const readNotes = () => {
  try {
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper function to write notes
const writeNotes = (notes) => {
  fs.writeFileSync(dataPath, JSON.stringify(notes, null, 2));
};

// Routes

// Get all notes
app.get('/api/notes', (req, res) => {
  try {
    const notes = readNotes();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read notes' });
  }
});

// Get notes by date
app.get('/api/notes/date/:date', (req, res) => {
  try {
    const notes = readNotes();
    const filtered = notes.filter(note => note.date === req.params.date);
    res.json(filtered);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read notes' });
  }
});

// Search notes
app.get('/api/search', (req, res) => {
  try {
    const query = req.query.q?.toLowerCase() || '';
    const notes = readNotes();
    
    if (!query) {
      return res.json(notes);
    }
    
    const results = notes.filter(note => 
      note.title.toLowerCase().includes(query) || 
      note.content.toLowerCase().includes(query)
    );
    
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search notes' });
  }
});

// Create a new note
app.post('/api/notes', (req, res) => {
  try {
    const { title, content, date } = req.body;
    
    if (!title || !content || !date) {
      return res.status(400).json({ error: 'Title, content, and date are required' });
    }
    
    const notes = readNotes();
    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      date,
      createdAt: new Date().toISOString()
    };
    
    notes.push(newNote);
    writeNotes(notes);
    
    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create note' });
  }
});

// Update a note
app.put('/api/notes/:id', (req, res) => {
  try {
    const { title, content, date } = req.body;
    const notes = readNotes();
    
    const noteIndex = notes.findIndex(n => n.id === req.params.id);
    
    if (noteIndex === -1) {
      return res.status(404).json({ error: 'Note not found' });
    }
    
    notes[noteIndex] = {
      ...notes[noteIndex],
      title: title || notes[noteIndex].title,
      content: content || notes[noteIndex].content,
      date: date || notes[noteIndex].date,
      updatedAt: new Date().toISOString()
    };
    
    writeNotes(notes);
    res.json(notes[noteIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update note' });
  }
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
  try {
    const notes = readNotes();
    const filtered = notes.filter(n => n.id !== req.params.id);
    
    if (filtered.length === notes.length) {
      return res.status(404).json({ error: 'Note not found' });
    }
    
    writeNotes(filtered);
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete note' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api`);
});
