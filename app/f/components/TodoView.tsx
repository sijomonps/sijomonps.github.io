'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  FiTrash2,
  FiEdit2,
  FiX,
  FiPlus,
  FiAlertCircle,
  FiRefreshCw,
  FiCheck,
  FiCalendar,
} from 'react-icons/fi';
import { Ring, Pager } from './Indicators';
import { motion, useReducedMotion } from 'framer-motion';
import { type Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabaseClient';
import { TodoItem } from '@/lib/todoTypes';

interface TodoViewProps {
  session?: Session | null;
  onTasksCountChange?: (remaining: number, total: number) => void;
}

const PAGE_SIZE = 15;

function formatCreatedDate(dateStr?: string | null): string | null {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;

  const day = d.getDate().toString().padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

/**
 * Reorders tasks when toggling completion status:
 * - Marked completed: placed at the end of the active list, on top of previously marked tasks.
 * - Unmarked: returns to the active list, placed right above the marked tasks.
 */
function reorderOnToggle(currentTodos: TodoItem[], todoId: string, nextCompleted: boolean): TodoItem[] {
  const currentTodo = currentTodos.find((t) => t.id === todoId);
  if (!currentTodo) return currentTodos;

  const updatedTodo = { ...currentTodo, is_completed: nextCompleted };
  const activeTodos = currentTodos.filter((t) => t.id !== todoId && !t.is_completed);
  const completedTodos = currentTodos.filter((t) => t.id !== todoId && t.is_completed);

  if (nextCompleted) {
    // Put at the end of the active list, on top of the marked tasks
    return [...activeTodos, updatedTodo, ...completedTodos];
  } else {
    // Return to the active section, right before completed tasks
    return [...activeTodos, updatedTodo, ...completedTodos];
  }
}

export default function TodoView({ session, onTasksCountChange }: TodoViewProps) {
  const reduced = useReducedMotion();
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Inline editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  // Drag and Reorder state (local slot indices on current page)
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropInsertionIndex, setDropInsertionIndex] = useState<number | null>(null);

  const editInputRef = useRef<HTMLInputElement>(null);
  const todosRef = useRef<TodoItem[]>([]);
  todosRef.current = todos;

  const currentPageRef = useRef(currentPage);
  currentPageRef.current = currentPage;

  const itemElementsRef = useRef<Map<string, HTMLElement>>(new Map());
  const dragSessionRef = useRef<{
    sourceId: string;
    sourceLocalIndex: number;
    sourceGlobalIndex: number;
    pointerId: number;
  } | null>(null);
  const dropInsertionIndexRef = useRef<number | null>(null);
  const isSavingOrderRef = useRef(false);

  // Pagination metrics (at least 15 tasks per page)
  const totalItems = todos.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalItems);
  const paginatedTodos = todos.slice(startIndex, endIndex);

  // Keep current page valid if todos length decreases (e.g., on task deletion)
  useEffect(() => {
    const maxPage = Math.max(1, Math.ceil(todos.length / PAGE_SIZE));
    if (currentPage > maxPage) {
      setCurrentPage(maxPage);
    }
  }, [todos.length, currentPage]);

  // Fetch todos from Supabase (ordered by sort_order ASC, then created_at DESC)
  const fetchTodos = useCallback(async () => {
    if (!supabase) return;

    try {
      setIsLoading(true);
      setErrorMessage(null);

      // Attempt to query ordered by sort_order ASC, then created_at DESC
      let { data, error } = await supabase
        .from('todo_items')
        .select('*')
        .order('sort_order', { ascending: true, nullsFirst: false })
        .order('created_at', { ascending: false });

      // Fallback if sort_order column does not exist yet in live Supabase
      if (
        error &&
        (error.code === '42703' || error.code === 'PGRST204' || error.message?.includes('sort_order'))
      ) {
        const fallbackRes = await supabase
          .from('todo_items')
          .select('*')
          .order('created_at', { ascending: false });
        data = fallbackRes.data;
        error = fallbackRes.error;
      }

      if (error) {
        setErrorMessage(error.message || 'Failed to load tasks.');
      } else {
        const items = (data as TodoItem[]) || [];
        setTodos(items);
      }
    } catch {
      setErrorMessage('Could not load tasks. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Optional notification for parent
  useEffect(() => {
    const remaining = todos.filter((t) => !t.is_completed).length;
    onTasksCountChange?.(remaining, todos.length);
  }, [todos, onTasksCountChange]);

  // Auto focus on edit input
  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  // Add new task
  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || isSubmitting) return;

    if (!supabase) {
      setErrorMessage('Database connection unavailable.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      // Verify authenticated Supabase user immediately before insertion
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      const authenticatedUser = user || session?.user;

      if (userError || !authenticatedUser || !authenticatedUser.id) {
        setErrorMessage(
          `Session error: ${userError?.message || 'No authenticated user session found.'} Please sign in again.`,
        );
        return;
      }

      const ownerId = authenticatedUser.id;

      // Calculate sort_order so new task appears at the top of active tasks
      const minOrder =
        todos.length > 0
          ? Math.min(...todos.map((t) => (typeof t.sort_order === 'number' ? t.sort_order : 0)))
          : 0;
      const newSortOrder = minOrder - 1;

      // Attempt insert with sort_order
      let insertRes = await supabase
        .from('todo_items')
        .insert({
          user_id: ownerId,
          text: trimmed,
          is_completed: false,
          sort_order: newSortOrder,
        })
        .select()
        .single();

      // Fallback if sort_order column does not exist yet
      const isMissingSortOrder =
        insertRes.error &&
        (insertRes.error.code === 'PGRST204' ||
          insertRes.error.code === '42703' ||
          insertRes.error.message?.includes('sort_order'));

      if (isMissingSortOrder) {
        insertRes = await supabase
          .from('todo_items')
          .insert({
            user_id: ownerId,
            text: trimmed,
            is_completed: false,
          })
          .select()
          .single();
      }

      if (insertRes.error) {
        const hintText = insertRes.error.hint ? ` (${insertRes.error.hint})` : '';
        const diagnosis = `[User authenticated: YES, Owner ID matched: YES]`;
        setErrorMessage(
          `Failed to add task [${insertRes.error.code || 'ERROR'}]: ${insertRes.error.message}${hintText} ${diagnosis}`,
        );
        return;
      }

      if (!insertRes.data) {
        setErrorMessage('Failed to add task: No data returned from database.');
        return;
      }

      // Add to list, clear input, and jump to page 1 to immediately see the new task
      setTodos((prev) => [insertRes.data as TodoItem, ...prev]);
      setInputText('');
      setCurrentPage(1);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to add task.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle completion: when marked, smoothly moves to the end of the active list on top of marked tasks
  const handleToggleComplete = async (todo: TodoItem) => {
    if (!supabase) return;

    const nextCompleted = !todo.is_completed;
    const previousTodos = [...todos];
    const newTodos = reorderOnToggle(todos, todo.id, nextCompleted);

    // Optimistic update
    setTodos(newTodos);

    try {
      const { error } = await supabase
        .from('todo_items')
        .update({ is_completed: nextCompleted })
        .eq('id', todo.id);

      if (error) {
        // Rollback on failure
        setTodos(previousTodos);
        setErrorMessage(`Failed to update task [${error.code || 'ERROR'}]: ${error.message}`);
        return;
      }

      // Persist reordered sort positions permanently to database
      await persistOrder(newTodos, previousTodos);
    } catch {
      setTodos(previousTodos);
      setErrorMessage('Network error while updating task.');
    }
  };

  // Start editing
  const handleStartEdit = (todo: TodoItem) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
    setErrorMessage(null);
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  // Save edited task
  const handleSaveEdit = async (todo: TodoItem) => {
    const trimmed = editingText.trim();
    if (!trimmed) {
      setErrorMessage('Task cannot be empty.');
      return;
    }
    if (trimmed === todo.text) {
      handleCancelEdit();
      return;
    }
    if (!supabase) return;

    try {
      setIsUpdating(true);
      setErrorMessage(null);

      const { error } = await supabase.from('todo_items').update({ text: trimmed }).eq('id', todo.id);

      if (error) {
        setErrorMessage(`Failed to save changes [${error.code || 'ERROR'}]: ${error.message}`);
      } else {
        setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, text: trimmed } : t)));
        handleCancelEdit();
      }
    } catch {
      setErrorMessage('Failed to save changes.');
    } finally {
      setIsUpdating(false);
    }
  };

  // Delete task
  const handleDelete = async (id: string) => {
    if (!supabase) return;

    const previousTodos = todos;
    const remainingTodos = todos.filter((t) => t.id !== id);
    setTodos(remainingTodos);

    // Adjust page if current page exceeds new total pages
    const newTotalPages = Math.max(1, Math.ceil(remainingTodos.length / PAGE_SIZE));
    if (currentPage > newTotalPages) {
      setCurrentPage(newTotalPages);
    }

    try {
      const { error } = await supabase.from('todo_items').delete().eq('id', id);

      if (error) {
        setTodos(previousTodos);
        setErrorMessage(`Failed to delete task [${error.code || 'ERROR'}]: ${error.message}`);
      }
    } catch {
      setTodos(previousTodos);
      setErrorMessage('Failed to delete task.');
    }
  };

  // Persist reordered tasks permanently to Supabase
  const persistOrder = async (reordered: TodoItem[], fallback: TodoItem[]) => {
    const client = supabase;
    if (!client) return;

    // Check which items need their sort_order updated
    const updates: { id: string; sort_order: number }[] = [];
    const normalized = reordered.map((item, idx) => {
      if (item.sort_order !== idx) {
        updates.push({ id: item.id, sort_order: idx });
        return { ...item, sort_order: idx };
      }
      return item;
    });

    if (updates.length === 0) return;

    // Guard against simultaneous conflicting saves
    if (isSavingOrderRef.current) return;
    isSavingOrderRef.current = true;

    try {
      const {
        data: { user },
        error: userError,
      } = await client.auth.getUser();

      const authenticatedUser = user || session?.user;
      if (userError || !authenticatedUser || !authenticatedUser.id) {
        setTodos(fallback);
        setErrorMessage(
          `Session error: ${userError?.message || 'No authenticated user session found.'} Please sign in again.`,
        );
        return;
      }

      const ownerId = authenticatedUser.id;

      // Optimistically update normalized sort_orders in state
      setTodos(normalized);

      // Update sort_order for modified rows, targeting both task ID and owner ID
      const results = await Promise.all(
        updates.map(({ id, sort_order }) =>
          client.from('todo_items').update({ sort_order }).eq('id', id).eq('user_id', ownerId),
        ),
      );

      const failure = results.find((r) => r.error);
      if (failure && failure.error) {
        const postgrestErr = failure.error;
        const code = postgrestErr.code || 'UNKNOWN';
        const message = postgrestErr.message || 'Database update failed';
        const details =
          postgrestErr.details &&
          typeof postgrestErr.details === 'string' &&
          postgrestErr.details.trim().length > 0
            ? ` (${postgrestErr.details.trim()})`
            : '';

        if (code === 'PGRST204' || code === '42703' || message.includes('sort_order')) {
          setErrorMessage(
            `Database column "sort_order" does not exist in Supabase [${code}]: ${message}. Please run the SQL migration to enable persistent reordering.`,
          );
        } else if (
          code === '42501' ||
          message.toLowerCase().includes('permission denied') ||
          message.toLowerCase().includes('row-level security')
        ) {
          setErrorMessage(
            `Database permission error [${code}]: ${message}${details}. UPDATE grant required on "sort_order". Please run the SQL migration.`,
          );
        } else {
          setErrorMessage(
            `Failed to save task order [${code}]: ${message}${details}. Restored previous order.`,
          );
        }
        setTodos(fallback);
        return;
      }
    } catch (err: unknown) {
      setTodos(fallback);
      const postgrestErr = err as { code?: string; message?: string; details?: string | null };
      const code = postgrestErr?.code ? ` [${postgrestErr.code}]` : '';
      const msg =
        postgrestErr?.message ||
        (err instanceof Error ? err.message : String(err) || 'Database update failed');
      const details =
        postgrestErr?.details &&
        typeof postgrestErr.details === 'string' &&
        postgrestErr.details.trim().length > 0
          ? ` (${postgrestErr.details.trim()})`
          : '';
      setErrorMessage(`Failed to save task order${code}: ${msg}${details}. Restored previous order.`);
    } finally {
      isSavingOrderRef.current = false;
    }
  };

  // Reorder tasks in list (used by both drag-and-drop and keyboard shortcuts)
  const reorderTasks = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return;
    if (fromIndex >= todos.length || toIndex >= todos.length) return;

    const previousTodos = [...todos];
    const newTodos = [...todos];
    const [movedItem] = newTodos.splice(fromIndex, 1);
    newTodos.splice(toIndex, 0, movedItem);

    setTodos(newTodos);
    persistOrder(newTodos, previousTodos);
  };

  // Keyboard accessibility for reordering
  const handleKeyDown = (e: React.KeyboardEvent, localIndex: number) => {
    const startIdx = (currentPage - 1) * PAGE_SIZE;
    const globalIndex = startIdx + localIndex;

    if (e.key === 'ArrowUp' || (e.altKey && e.key === 'ArrowUp')) {
      e.preventDefault();
      if (globalIndex > 0) {
        reorderTasks(globalIndex, globalIndex - 1);
        if (localIndex === 0 && currentPage > 1) {
          setCurrentPage((p) => p - 1);
        }
      }
    } else if (e.key === 'ArrowDown' || (e.altKey && e.key === 'ArrowDown')) {
      e.preventDefault();
      if (globalIndex < todos.length - 1) {
        reorderTasks(globalIndex, globalIndex + 1);
        if (localIndex === paginatedTodos.length - 1 && currentPage < totalPages) {
          setCurrentPage((p) => p + 1);
        }
      }
    }
  };

  // Pointer drag handling for both desktop mouse and mobile touch
  const handlePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    todoId: string,
    localIndex: number,
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (editingId) return;

    const currentStartIndex = (currentPageRef.current - 1) * PAGE_SIZE;
    const globalIndex = currentStartIndex + localIndex;

    dragSessionRef.current = {
      sourceId: todoId,
      sourceLocalIndex: localIndex,
      sourceGlobalIndex: globalIndex,
      pointerId: e.pointerId,
    };
    dropInsertionIndexRef.current = localIndex;

    setDraggedId(todoId);
    setDropInsertionIndex(localIndex);

    const onPointerMove = (moveEv: PointerEvent) => {
      if (!dragSessionRef.current) return;
      const clientY = moveEv.clientY;
      const startIdx = (currentPageRef.current - 1) * PAGE_SIZE;
      const visibleTodos = todosRef.current.slice(startIdx, startIdx + PAGE_SIZE);

      const rects: { localIndex: number; mid: number }[] = [];
      visibleTodos.forEach((t, i) => {
        const el = itemElementsRef.current.get(t.id);
        if (el) {
          const r = el.getBoundingClientRect();
          rects.push({ localIndex: i, mid: (r.top + r.bottom) / 2 });
        }
      });

      if (rects.length === 0) return;

      let targetSlot = 0;
      if (clientY < rects[0].mid) {
        targetSlot = 0;
      } else if (clientY >= rects[rects.length - 1].mid) {
        targetSlot = rects.length;
      } else {
        for (let i = 0; i < rects.length - 1; i++) {
          if (clientY >= rects[i].mid && clientY < rects[i + 1].mid) {
            targetSlot = i + 1;
            break;
          }
        }
      }

      dropInsertionIndexRef.current = targetSlot;
      setDropInsertionIndex(targetSlot);
    };

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);

      const session = dragSessionRef.current;
      const targetSlot = dropInsertionIndexRef.current;

      dragSessionRef.current = null;
      dropInsertionIndexRef.current = null;
      setDraggedId(null);
      setDropInsertionIndex(null);

      if (!session || targetSlot === null) return;
      const sourceLocal = session.sourceLocalIndex;

      // If dropped in current slot, no move needed
      if (targetSlot === sourceLocal || targetSlot === sourceLocal + 1) return;

      const destLocal = sourceLocal < targetSlot ? targetSlot - 1 : targetSlot;
      const startIdx = (currentPageRef.current - 1) * PAGE_SIZE;
      const globalSource = session.sourceGlobalIndex;
      const globalDest = startIdx + destLocal;

      if (globalSource !== globalDest) {
        reorderTasks(globalSource, globalDest);
      }
    };

    const onPointerCancel = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);

      dragSessionRef.current = null;
      dropInsertionIndexRef.current = null;
      setDraggedId(null);
      setDropInsertionIndex(null);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
  };

  // Helper to render drop indicator line at slot
  const renderDropIndicator = (slotIndex: number) => {
    if (dropInsertionIndex !== slotIndex) return null;
    const sourceLocal = dragSessionRef.current?.sourceLocalIndex;
    if (sourceLocal === slotIndex || sourceLocal === slotIndex - 1) return null;

    return (
      <li
        key={`drop-indicator-${slotIndex}`}
        className="px-3 py-1 -my-1 relative z-20 pointer-events-none transition-all duration-150 animate-in fade-in"
        aria-hidden="true"
      >
        <div className="h-0.5 w-full bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
      </li>
    );
  };

  const completedCount = todos.filter((t) => t.is_completed).length;
  const remainingCount = todos.length - completedCount;

  const progress = totalItems ? completedCount / totalItems : 0;
  return (
    <>
      <div className="page-heading">
        <h1>To-do</h1>
        <button
          className="icon-btn refresh"
          onClick={fetchTodos}
          disabled={isLoading}
          aria-label="Refresh tasks"
        >
          <FiRefreshCw className={isLoading ? 'animate-spin' : ''} />
        </button>
      </div>
      {errorMessage && (
        <div role="alert">
          <FiAlertCircle />
          {errorMessage}
          <button className="icon-btn" onClick={() => setErrorMessage(null)} aria-label="Dismiss">
            <FiX />
          </button>
        </div>
      )}
      <div className="tasks">
        <section className="progress-panel panel" aria-label="Task progress">
          <div className="meter">
            <Ring fraction={progress} />
            <strong>{Math.round(progress * 100)}%</strong>
          </div>
          {isLoading && !totalItems ? (
            <p>Loading progress…</p>
          ) : (
            <div aria-live="polite">
              <h2>{remainingCount} pending</h2>
              <p>
                {completedCount} of {totalItems} completed
              </p>
            </div>
          )}
        </section>
        <div>
          <form className="task-form" onSubmit={handleAddTodo}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Add a new task…"
              aria-label="New task"
              disabled={isSubmitting}
              maxLength={200}
            />
            <button
              type="submit"
              className="primary"
              disabled={!inputText.trim() || isSubmitting}
              aria-label="Add task"
            >
              <FiPlus />
              Add
            </button>
          </form>
          <section className="panel task-list">
            <h2>My tasks</h2>
            {isLoading && !totalItems ? (
              <p className="loading" role="status">
                Loading tasks…
              </p>
            ) : !totalItems ? (
              <div className="empty">
                <FiCheck />
                No tasks yet<p>Add a task above to plan your day.</p>
              </div>
            ) : (
              <ul>
                {renderDropIndicator(0)}
                {paginatedTodos.map((todo, localIndex) => {
                  const editing = editingId === todo.id;
                  const formattedDate = formatCreatedDate(todo.created_at);
                  const index = startIndex + localIndex;
                  return (
                    <React.Fragment key={todo.id}>
                      {todo.is_completed && !paginatedTodos[localIndex - 1]?.is_completed && (
                        <li className="done-label">
                          Completed <span>{completedCount}</span>
                        </li>
                      )}
                      <motion.li
                        layout={draggedId || reduced ? false : 'position'}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        ref={(el) => {
                          if (el) itemElementsRef.current.set(todo.id, el);
                          else itemElementsRef.current.delete(todo.id);
                        }}
                        className="task-row"
                        data-completed={todo.is_completed}
                        data-dragging={draggedId === todo.id}
                      >
                        <button
                          className="grip icon-btn"
                          disabled={!!editingId}
                          aria-label={`Task "${todo.text}". Position ${index + 1} of ${todos.length}. Press Up or Down Arrow to change order.`}
                          title="Drag to reorder (or press Up/Down)"
                          onPointerDown={(e) => handlePointerDown(e, todo.id, localIndex)}
                          onKeyDown={(e) => handleKeyDown(e, localIndex)}
                        >
                          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                            {[4, 8, 12].map((y) => (
                              <g key={y}>
                                <circle cx="5" cy={y} r="1.3" />
                                <circle cx="11" cy={y} r="1.3" />
                              </g>
                            ))}
                          </svg>
                        </button>
                        {editing ? (
                          <>
                            <input
                              ref={editInputRef}
                              aria-label="Edit task"
                              value={editingText}
                              maxLength={200}
                              disabled={isUpdating}
                              onChange={(e) => setEditingText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit(todo);
                                if (e.key === 'Escape') handleCancelEdit();
                              }}
                            />
                            <button
                              className="icon-btn"
                              aria-label="Save"
                              disabled={isUpdating || !editingText.trim()}
                              onClick={() => handleSaveEdit(todo)}
                            >
                              <FiCheck />
                            </button>
                            <button
                              className="icon-btn"
                              aria-label="Cancel"
                              disabled={isUpdating}
                              onClick={handleCancelEdit}
                            >
                              <FiX />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="task-toggle"
                              disabled={isUpdating}
                              aria-pressed={todo.is_completed}
                              aria-label={`Mark "${todo.text}" ${todo.is_completed ? 'incomplete' : 'complete'}`}
                              onClick={() => handleToggleComplete(todo)}
                            >
                              <span className="check">{todo.is_completed && <FiCheck />}</span>
                              <span>
                                <b>{todo.text}</b>
                                {formattedDate && (
                                  <small>
                                    <FiCalendar />
                                    {formattedDate}
                                  </small>
                                )}
                              </span>
                            </button>
                            <div className="row-actions">
                              <button
                                className="icon-btn"
                                onClick={() => handleStartEdit(todo)}
                                aria-label={`Edit "${todo.text}"`}
                              >
                                <FiEdit2 />
                              </button>
                              <button
                                className="icon-btn"
                                onClick={() => handleDelete(todo.id)}
                                aria-label={`Delete "${todo.text}"`}
                              >
                                <FiTrash2 />
                              </button>
                            </div>
                          </>
                        )}
                      </motion.li>
                      {renderDropIndicator(localIndex + 1)}
                    </React.Fragment>
                  );
                })}
              </ul>
            )}
            {totalPages > 1 && (
              <Pager page={currentPage} total={totalItems} size={PAGE_SIZE} onChange={setCurrentPage} />
            )}
          </section>
        </div>
      </div>
    </>
  );
}
