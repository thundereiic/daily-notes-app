<template>
  <div class="search-container">
    <input
      v-model="query"
      type="text"
      placeholder="🔍 Search your notes..."
      class="search-input"
      @input="handleSearch"
    />
    <button v-if="query" @click="clearSearch" class="clear-btn">✕</button>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'SearchBar',
  emits: ['search'],
  setup(props, { emit }) {
    const query = ref('');

    const handleSearch = () => {
      emit('search', query.value);
    };

    const clearSearch = () => {
      query.value = '';
      emit('search', '');
    };

    return {
      query,
      handleSearch,
      clearSearch
    };
  }
};
</script>

<style scoped>
.search-container {
  position: relative;
  margin-bottom: 30px;
}

.search-input {
  width: 100%;
  padding: 15px 45px 15px 15px;
  border: none;
  border-radius: 10px;
  font-size: 1em;
  background: white;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.clear-btn {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 1.2em;
  cursor: pointer;
  color: #999;
  transition: color 0.3s ease;
}

.clear-btn:hover {
  color: #333;
}
</style>
