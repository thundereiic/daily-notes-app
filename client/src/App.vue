<template>
  <div class="app-container">
    <header class="header">
      <h1>📝 Daily Notes</h1>
      <p>Record your everyday's little things</p>
    </header>

    <div class="main-content">
      <!-- Search Bar -->
      <SearchBar @search="handleSearch" />

      <!-- Add Note Form -->
      <NoteForm @add-note="handleAddNote" />

      <!-- Notes List -->
      <NoteList 
        :notes="displayedNotes" 
        @edit-note="handleEditNote"
        @delete-note="handleDeleteNote"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import SearchBar from './components/SearchBar.vue';
import NoteForm from './components/NoteForm.vue';
import NoteList from './components/NoteList.vue';

const API_BASE = 'http://localhost:3000/api';

export default {
  name: 'App',
  components: {
    SearchBar,
    NoteForm,
    NoteList
  },
  setup() {
    const notes = ref([]);
    const searchQuery = ref('');

    const displayedNotes = computed(() => {
      if (!searchQuery.value.trim()) {
        return notes.value.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
      
      const query = searchQuery.value.toLowerCase();
      return notes.value.filter(note => 
        note.title.toLowerCase().includes(query) || 
        note.content.toLowerCase().includes(query)
      ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    });

    const fetchNotes = async () => {
      try {
        const response = await axios.get(`${API_BASE}/notes`);
        notes.value = response.data;
      } catch (error) {
        console.error('Failed to fetch notes:', error);
      }
    };

    const handleAddNote = async (noteData) => {
      try {
        const response = await axios.post(`${API_BASE}/notes`, noteData);
        notes.value.push(response.data);
        console.log('Note added successfully');
      } catch (error) {
        console.error('Failed to add note:', error);
      }
    };

    const handleEditNote = async (id, updatedData) => {
      try {
        const response = await axios.put(`${API_BASE}/notes/${id}`, updatedData);
        const index = notes.value.findIndex(n => n.id === id);
        if (index !== -1) {
          notes.value[index] = response.data;
        }
        console.log('Note updated successfully');
      } catch (error) {
        console.error('Failed to update note:', error);
      }
    };

    const handleDeleteNote = async (id) => {
      try {
        await axios.delete(`${API_BASE}/notes/${id}`);
        notes.value = notes.value.filter(n => n.id !== id);
        console.log('Note deleted successfully');
      } catch (error) {
        console.error('Failed to delete note:', error);
      }
    };

    const handleSearch = (query) => {
      searchQuery.value = query;
    };

    onMounted(() => {
      fetchNotes();
    });

    return {
      notes,
      displayedNotes,
      searchQuery,
      handleAddNote,
      handleEditNote,
      handleDeleteNote,
      handleSearch
    };
  }
};
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.header {
  text-align: center;
  color: white;
  margin-bottom: 30px;
  padding: 20px;
}

.header h1 {
  font-size: 2.5em;
  margin-bottom: 10px;
}

.header p {
  font-size: 1.1em;
  opacity: 0.9;
}

.main-content {
  max-width: 900px;
  margin: 0 auto;
}
</style>
