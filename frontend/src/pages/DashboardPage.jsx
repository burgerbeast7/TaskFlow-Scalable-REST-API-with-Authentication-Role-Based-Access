import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import ConfirmModal from '../components/ConfirmModal';
import Pagination from '../components/Pagination';
import {
  Plus,
  Search,
  ClipboardList,
  Clock,
  Loader,
  CheckCircle2,
  ListTodo,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();

  // Task state
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filters
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDebounce, setSearchDebounce] = useState('');

  // Modals
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Stats
  const [stats, setStats] = useState({ total: 0, pending: 0, in_progress: 0, completed: 0 });

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchDebounce(searchQuery);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (statusFilter) params.status = statusFilter;
      if (searchDebounce) params.search = searchDebounce;

      const response = await tasksAPI.getAll(params);
      setTasks(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, searchDebounce]);

  // Fetch stats (all tasks without filters for counts)
  const fetchStats = useCallback(async () => {
    try {
      const response = await tasksAPI.getAll({ limit: 1 });
      const total = response.data.pagination.total;

      const [pendingRes, progressRes, completedRes] = await Promise.all([
        tasksAPI.getAll({ status: 'pending', limit: 1 }),
        tasksAPI.getAll({ status: 'in_progress', limit: 1 }),
        tasksAPI.getAll({ status: 'completed', limit: 1 }),
      ]);

      setStats({
        total,
        pending: pendingRes.data.pagination.total,
        in_progress: progressRes.data.pagination.total,
        completed: completedRes.data.pagination.total,
      });
    } catch (error) {
      // Stats are non-critical, fail silently
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // Create or Update task
  const handleSaveTask = async (formData) => {
    try {
      if (editingTask) {
        await tasksAPI.update(editingTask.id, formData);
        toast.success('Task updated successfully');
      } else {
        await tasksAPI.create(formData);
        toast.success('Task created successfully');
      }
      setShowTaskModal(false);
      setEditingTask(null);
      fetchTasks();
      fetchStats();
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to save task';
      toast.error(msg);
      throw error; // Let the modal know
    }
  };

  // Delete task
  const handleDeleteTask = async () => {
    if (!deletingTask) return;
    setDeleteLoading(true);
    try {
      await tasksAPI.delete(deletingTask.id);
      toast.success('Task deleted');
      setDeletingTask(null);
      fetchTasks();
      fetchStats();
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to delete task';
      toast.error(msg);
    } finally {
      setDeleteLoading(false);
    }
  };

  // Open edit modal
  const handleEdit = (task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  // Open create modal
  const handleCreate = () => {
    setEditingTask(null);
    setShowTaskModal(true);
  };

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1>
              {isAdmin ? '📊 Admin Dashboard' : '📋 My Tasks'}
            </h1>
            <p>
              {isAdmin
                ? 'Manage all users\' tasks across the platform'
                : `Welcome back, ${user?.name}. Here are your tasks.`}
            </p>
          </div>
          <button className="btn btn-primary" onClick={handleCreate} id="create-task-btn">
            <Plus size={18} />
            New Task
          </button>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total">
              <ListTodo size={24} />
            </div>
            <div>
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon pending">
              <Clock size={24} />
            </div>
            <div>
              <div className="stat-value">{stats.pending}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon progress">
              <Loader size={24} />
            </div>
            <div>
              <div className="stat-value">{stats.in_progress}</div>
              <div className="stat-label">In Progress</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon completed">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <div className="stat-value">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-wrapper">
            <Search size={16} />
            <input
              type="text"
              className="search-input"
              placeholder="Search tasks by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="search-tasks-input"
            />
          </div>
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            id="status-filter-select"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Task List */}
        {loading ? (
          <div className="spinner-container">
            <div className="spinner" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={48} />
            <h3>No tasks found</h3>
            <p>
              {searchQuery || statusFilter
                ? 'Try adjusting your filters.'
                : 'Create your first task to get started!'}
            </p>
            {!searchQuery && !statusFilter && (
              <button className="btn btn-primary" onClick={handleCreate}>
                <Plus size={16} />
                Create Task
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="task-list">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={setDeletingTask}
                  showUser={isAdmin}
                />
              ))}
            </div>

            <Pagination pagination={pagination} onPageChange={setPage} />
          </>
        )}
      </main>

      <Footer />

      {/* Task Modal (Create/Edit) */}
      {showTaskModal && (
        <TaskModal
          task={editingTask}
          onSave={handleSaveTask}
          onClose={() => {
            setShowTaskModal(false);
            setEditingTask(null);
          }}
        />
      )}

      {/* Delete Confirmation */}
      {deletingTask && (
        <ConfirmModal
          title="Delete Task"
          message={`Are you sure you want to delete "${deletingTask.title}"? This action cannot be undone.`}
          onConfirm={handleDeleteTask}
          onCancel={() => setDeletingTask(null)}
          loading={deleteLoading}
        />
      )}
    </div>
  );
}
