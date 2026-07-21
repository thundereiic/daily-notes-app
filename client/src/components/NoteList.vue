<template>
  <div class="notes-list">
    <div v-if="notes.length === 0" class="empty-state">
      <p>📭 No notes yet. Create your first note!</p>
    </div>

    <div v-else class="notes-grid">
      <div v-for="note in notes" :key="note.id" class="note-card">
        <div class="note-header">
          <h3 class="note-title">{{ note.title }}</h3>
          <span class="note-date">{{ formatDate(note.date) }}</span>
        </div>

        <p class="note-content">{{ truncateContent(note.content) }}</p>

        <div class="note-actions">
          <button @click="editNote(note)" class="btn-edit">✏️ Edit</button>
          <button @click="deleteNote(note.id)" class="btn-delete">🗑️ Delete</button>
        </div>
      </div>
    </div>

    <!-- Edit Modal -->
    <div v-if="editingNote" class="modal-overlay" @click="closeEditModal">
      <div class="modal" @click.stop>
        <h2>Edit Note</h2>
        <div class="form-group">
          <label>Title</label>
          <input v-model="editingNote.title" type="text" />
        </div>
        <div class="form-group">
          <label>Content</label>
          <textarea v-model="editingNote.content" rows="5"></textarea>
        </div>
        <div class="form-group">
          <label>Date</label>
          <input v-model="editingNote.date" type="date" />
        </div>
        <div class="modal-actions">
          <button @click="saveEdit" class="btn-save">💾 Save</button>
          <button @click="closeEditModal" class="btn-cancel">❌ Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'NoteList',
  props: {
    notes: {
      type: Array,
      required: true
    }
  },
  emits: ['edit-note', 'delete-note'],
  setup(props, { emit }) {
    const editingNote = ref(null);

    const formatDate = (dateString) => {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('en-US', options);
    };

    const truncateContent = (content) => {
      return content.length > 100 ? content.substring(0, 100) + '...' : content;
    };

    const editNote = (note) => {
      editingNote.value = { ...note };
    };

    const closeEditModal = () => {
      editingNote.value = null;
    };

    const saveEdit = () => {
      if (editingNote.value) {
        emit('edit-note', editingNote.value.id, {
          title: editingNote.value.title,
          content: editingNote.value.content,
          date: editingNote.value.date
        });
        closeEditModal();
      }
    };

    const deleteNote = (id) => {
      if (confirm('Are you sure you want to delete this note?')) {
        emit('delete-note', id);
      }
    };

    return {
      editingNote,
      formatDate,
      truncateContent,
      editNote,
      closeEditModal,
      saveEdit,
      deleteNote
    };
  }
};
</script>

<style scoped>
.notes-list {
  margin-top: 30px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 10px;
  color: #999;
  font-size: 1.2em;
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.note-card {
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.note-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
}

.note-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  gap: 10px;
}

.note-title {
  font-size: 1.2em;
  color: #333;
  margin: 0;
  flex: 1;
}

.note-date {
  background: #f0f0f0;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.85em;
  color: #666;
  white-space: nowrap;
}

.note-content {
  color: #555;
  line-height: 1.6;
  margin: 0 0 15px 0;
  flex: 1;
}

.note-actions {
  display: flex;
  gap: 10px;
}

.btn-edit,
.btn-delete {
  flex: 1;
  padding: 8px 12px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9em;
  transition: all 0.3s ease;
}

.btn-edit {
  background: #e3f2fd;
  color: #1976d2;
}

.btn-edit:hover {
  background: #1976d2;
  color: white;
}

.btn-delete {
  background: #ffebee;
  color: #c62828;
}

.btn-delete:hover {
  background: #c62828;
  color: white;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 10px;
  padding: 30px;
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.modal h2 {
  margin: 0 0 20px 0;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  color: #333;
}

.form-group input,
.form-group textarea {
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  font-family: inherit;
  font-size: 1em;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.modal-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-save,
.btn-cancel {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-save {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-save:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-cancel {
  background: #f0f0f0;
  color: #333;
}

.btn-cancel:hover {
  background: #e0e0e0;
}
</style>
