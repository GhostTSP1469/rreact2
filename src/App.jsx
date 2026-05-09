import { useEffect, useState } from 'react';
import {
  addTodo,
  changeCompleted,
  deleteTodo,
  editTodo,
  getTodoById,
  getTodos,
} from './api/todoApi';
import { BestDishes } from '@/components/BestDishes';
import { CategoryStrip } from '@/components/CategoryStrip';
import { FeatureBar } from '@/components/FeatureBar';
import { MenuSection } from '@/components/MenuSection';
import { OfferSection } from '@/components/OfferSection';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { TodoFormDialog } from '@/components/TodoFormDialog';
import { TodoInfoDialog } from '@/components/TodoInfoDialog';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [query, setQuery] = useState('');
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(6);
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [infoItem, setInfoItem] = useState(null);

  async function loadTodos(page = pageNumber) {
    setLoading(true);

    try {
      const data = await getTodos(query, page, pageSize);
      setTodos(data || []);
    } catch (error) {
      alert('API error');
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTodos(pageNumber);
  }, [pageNumber]);

  async function submitSearch(event) {
    event.preventDefault();
    setPageNumber(1);
    await loadTodos(1);
  }

  function openAddForm() {
    setEditItem(null);
    setFormOpen(true);
  }

  function openEditForm(item) {
    setEditItem(item);
    setFormOpen(true);
  }

  function changeFormOpen(open) {
    setFormOpen(open);

    if (!open) {
      setEditItem(null);
    }
  }

  async function saveData(values) {
    try {
      if (editItem) {
        await editTodo(values);
      } else {
        await addTodo(values);
      }

      changeFormOpen(false);
      await loadTodos();
    } catch (error) {
      alert('Save error');
      console.log(error);
    }
  }

  async function removeItem(id) {
    try {
      await deleteTodo(id);
      await loadTodos();
    } catch (error) {
      alert('Delete error');
      console.log(error);
    }
  }

  async function openInfo(id) {
    try {
      const data = await getTodoById(id);
      setInfoItem(data);
    } catch (error) {
      alert('Info error');
      console.log(error);
    }
  }

  async function toggleItem(id) {
    try {
      await changeCompleted(id);
      await loadTodos();
    } catch (error) {
      alert('Status error');
      console.log(error);
    }
  }

  return (
    <>
      <SiteHeader onAddDish={openAddForm} />

      <main>
        <FeatureBar />
        <BestDishes />
        <CategoryStrip />
        <MenuSection
          loading={loading}
          onAddDish={openAddForm}
          onEditDish={openEditForm}
          onInfoDish={openInfo}
          onQueryChange={setQuery}
          onRemoveDish={removeItem}
          onSearch={submitSearch}
          onToggleDish={toggleItem}
          pageNumber={pageNumber}
          query={query}
          setPageNumber={setPageNumber}
          todos={todos}
        />
        <OfferSection />
      </main>

      <SiteFooter />

      <TodoFormDialog editItem={editItem} onOpenChange={changeFormOpen} open={formOpen} saveData={saveData} />
      <TodoInfoDialog item={infoItem} onOpenChange={(open) => !open && setInfoItem(null)} open={Boolean(infoItem)} />
    </>
  );
}
