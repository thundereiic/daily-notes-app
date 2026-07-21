# 📝 Daily Notes App

A simple and beautiful web application to record everyday's little things and search them easily.

## Features

✨ **Create Notes** - Write daily notes with titles, content, and dates
🔍 **Search** - Easily search notes by keywords in title or content
📅 **Date Organization** - Organize notes by date
✏️ **Edit** - Update existing notes
🗑️ **Delete** - Remove notes you no longer need
📱 **Responsive Design** - Works great on desktop and tablets

## Tech Stack

- **Frontend**: Vue 3 + Vite
- **Backend**: Node.js + Express
- **Database**: Local JSON file storage
- **Styling**: CSS3 with modern gradients and animations

## Project Structure

```
daily-notes-app/
├── server/
│   ├── index.js              # Express server with API routes
│   └── data/
│       └── notes.json        # Notes data storage
├── client/
│   ├── src/
│   │   ├── App.vue           # Main app component
│   │   ├── main.js           # Vue entry point
│   │   ├── components/
│   │   │   ├── NoteForm.vue  # Form to create notes
│   │   │   ├── NoteList.vue  # Display and manage notes
│   │   │   └── SearchBar.vue # Search functionality
│   │   └── styles/
│   │       └── main.css      # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── package.json
└── README.md
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/thundereiic/daily-notes-app.git
   cd daily-notes-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd client && npm install && cd ..
   ```

## Running the App

### Option 1: Run both frontend and backend together
```bash
npm run dev
```
This will start:
- Backend on `http://localhost:3000`
- Frontend on `http://localhost:5173`

### Option 2: Run separately

**Terminal 1 - Start backend:**
```bash
npm run server
```

**Terminal 2 - Start frontend:**
```bash
cd client
npm run dev
```

## API Endpoints

### Get all notes
```
GET /api/notes
```

### Get notes by date
```
GET /api/notes/date/:date
```

### Search notes
```
GET /api/search?q=query
```

### Create a note
```
POST /api/notes
Body: { "title": "...", "content": "...", "date": "YYYY-MM-DD" }
```

### Update a note
```
PUT /api/notes/:id
Body: { "title": "...", "content": "...", "date": "YYYY-MM-DD" }
```

### Delete a note
```
DELETE /api/notes/:id
```

### Health check
```
GET /api/health
```

## Usage

1. **Create a Note**
   - Fill in the title, content, and select a date
   - Click "Add Note" button
   - Your note will appear in the notes list

2. **Search Notes**
   - Use the search bar at the top
   - Type keywords to filter notes
   - Click the ✕ button to clear search

3. **Edit a Note**
   - Click the ✏️ Edit button on any note
   - Modify the content in the modal
   - Click "Save" to update

4. **Delete a Note**
   - Click the 🗑️ Delete button on any note
   - Confirm the deletion
   - Note will be removed

## Features Explained

### Search Functionality
- Real-time search across note titles and content
- Case-insensitive matching
- Instant filtering as you type

### Data Persistence
- Notes are stored in a JSON file (`server/data/notes.json`)
- Data persists between sessions
- No database setup required

### Responsive Design
- Beautiful gradient background
- Card-based layout with hover effects
- Works on mobile, tablet, and desktop
- Modern UI with smooth animations

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Future Enhancements

- [ ] Add tags/categories for notes
- [ ] Export notes to PDF
- [ ] Dark mode theme
- [ ] Cloud sync with backend database
- [ ] Mobile app version
- [ ] Rich text editor for notes
- [ ] Note sharing functionality

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## Support

If you encounter any issues, please create an issue in the GitHub repository.

---

**Happy noting! 📝✨**
