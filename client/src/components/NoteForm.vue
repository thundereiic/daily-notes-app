<template>
  <div class="form-container">
    <form @submit.prevent="submitNote" class="note-form">
      <div class="form-group">
        <label for="title">Title</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          placeholder="What's on your mind?"
          required
        />
      </div>

      <div class="form-group">
        <label for="content">Content</label>
        <textarea
          id="content"
          v-model="form.content"
          placeholder="Write your thoughts here..."
          rows="5"
          required
        ></textarea>
      </div>

      <div class="form-group">
        <label for="date">Date</label>
        <input
          id="date"
          v-model="form.date"
          type="date"
          required
        />
      </div>

      <button type="submit" class="submit-btn">➕ Add Note</button>
    </form>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'NoteForm',
  emits: ['add-note'],
  setup(props, { emit }) {
    const form = ref({
      title: '',
      content: '',
      date: new Date().toISOString().split('T')[0]
    });

    const submitNote = () => {
      if (form.value.title.trim() && form.value.content.trim() && form.value.date) {
        emit('add-note', { ...form.value });
        form.value = {
          title: '',
          content: '',
          date: new Date().toISOString().split('T')[0]
        };
      }
    };

    return {
      form,
      submitNote
    };
  }
};
</script>

<style scoped>
.form-container {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.note-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  color: #333;
  font-size: 0.95em;
}

.form-group input,
.form-group textarea {
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  font-size: 1em;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 5px;
  font-size: 1em;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.submit-btn:active {
  transform: translateY(0);
}
</style>
