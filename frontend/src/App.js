import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import DashboardPage from './pages/DashboardPage';
import CasesPage from './pages/CasesPage';
import DocumentsPage from './pages/DocumentsPage';
import TasksPage from './pages/TasksPage';

function App() {
  const [documents, setDocuments] = useState([]);
  const [cases, setCases] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [creating, setCreating] = useState(false);
  const [newDoc, setNewDoc] = useState({
    title: '',
    documentType: '',
    status: 'Draft',
    caseId: '',
  });
  const [newTask, setNewTask] = useState({
    title: '',
    status: 'Pending',
    priority: 'Medium',
    caseId: '',
    dueDate: '',
  });
  const [newCase, setNewCase] = useState({
    title: '',
    clientName: '',
    status: 'Open',
    description: '',
  });

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    try {
      setLoading(true);
      const [docsRes, casesRes, tasksRes] = await Promise.all([
        fetch('/api/documents'),
        fetch('/api/cases'),
        fetch('/api/tasks'),
      ]);
      if (!docsRes.ok || !casesRes.ok || !tasksRes.ok) {
        throw new Error('Failed to fetch data');
      }
      const [docs, casesData, tasksData] = await Promise.all([
        docsRes.json(),
        casesRes.json(),
        tasksRes.json(),
      ]);
      setDocuments(docs);
      setCases(casesData);
      setTasks(tasksData);
    } catch (err) {
      setError(err.message || 'Error fetching data');
    } finally {
      setLoading(false);
    }
  }

  async function createDocument(e) {
    e.preventDefault();
    try {
      setCreating(true);
      const res = await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDoc),
      });
      if (!res.ok) throw new Error('Failed to create document');
      setNewDoc({ title: '', documentType: '', status: 'Draft', caseId: '' });
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error creating document');
    } finally {
      setCreating(false);
    }
  }

  async function createTask(e) {
    e.preventDefault();
    try {
      setCreating(true);
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      if (!res.ok) throw new Error('Failed to create task');
      setNewTask({
        title: '',
        status: 'Pending',
        priority: 'Medium',
        caseId: '',
        dueDate: '',
      });
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error creating task');
    } finally {
      setCreating(false);
    }
  }

  async function createCase(e) {
    e.preventDefault();
    try {
      setCreating(true);
      const res = await fetch('/api/cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCase),
      });
      if (!res.ok) throw new Error('Failed to create case');
      setNewCase({
        title: '',
        clientName: '',
        status: 'Open',
        description: '',
      });
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error creating case');
    } finally {
      setCreating(false);
    }
  }

  async function updateDocumentStatus(id, status) {
    try {
      await fetch(`/api/documents/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error updating document');
    }
  }

  async function deleteDocument(id) {
    try {
      await fetch(`/api/documents/${id}`, { method: 'DELETE' });
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error deleting document');
    }
  }

  async function updateTaskStatus(id, status) {
    try {
      await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error updating task');
    }
  }

  async function deleteTask(id) {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      await loadAll();
    } catch (err) {
      setError(err.message || 'Error deleting task');
    }
  }

  const content = (
    <main className="app-main">
      {loading && <div className="info-banner">Loading data...</div>}
      {error && (
        <div className="info-banner info-banner-error">
          Failed to load data: {error}
        </div>
      )}
      <Routes>
        <Route
          path="/"
          element={
            <DashboardPage
              cases={cases}
              tasks={tasks}
              documents={documents}
              onUpdateTaskStatus={updateTaskStatus}
              onDeleteTask={deleteTask}
              onUpdateDocumentStatus={updateDocumentStatus}
              onDeleteDocument={deleteDocument}
            />
          }
        />
        <Route path="/cases" element={<CasesPage cases={cases} />} />
        <Route
          path="/documents"
          element={
            <DocumentsPage
              documents={documents}
              onUpdateStatus={updateDocumentStatus}
              onDelete={deleteDocument}
            />
          }
        />
        <Route
          path="/tasks"
          element={
            <TasksPage
              tasks={tasks}
              onUpdateStatus={updateTaskStatus}
              onDelete={deleteTask}
            />
          }
        />
      </Routes>

      <div className="grid three-col">
          <form className="card form-card" onSubmit={createCase}>
            <div className="card-header">
              <h2>Create Case</h2>
            </div>
            <label>
              Title
              <input
                required
                value={newCase.title}
                onChange={(e) => setNewCase({ ...newCase, title: e.target.value })}
              />
            </label>
            <label>
              Client Name
              <input
                required
                value={newCase.clientName}
                onChange={(e) =>
                  setNewCase({ ...newCase, clientName: e.target.value })
                }
              />
            </label>
            <label>
              Status
              <select
                value={newCase.status}
                onChange={(e) => setNewCase({ ...newCase, status: e.target.value })}
              >
                <option>Open</option>
                <option>Pending</option>
                <option>Closed</option>
              </select>
            </label>
            <label>
              Description
              <textarea
                rows="3"
                value={newCase.description}
                onChange={(e) =>
                  setNewCase({ ...newCase, description: e.target.value })
                }
              />
            </label>
            <button className="primary-button" type="submit" disabled={creating}>
              {creating ? 'Saving...' : 'Save Case'}
            </button>
          </form>

          <form className="card form-card" onSubmit={createTask}>
            <div className="card-header">
              <h2>Create Task</h2>
            </div>
            <label>
              Title
              <input
                required
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              />
            </label>
            <label>
              Case
              <select
                value={newTask.caseId}
                onChange={(e) => setNewTask({ ...newTask, caseId: e.target.value })}
              >
                <option value="">(optional)</option>
                {cases.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Status
              <select
                value={newTask.status}
                onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </label>
            <label>
              Priority
              <select
                value={newTask.priority}
                onChange={(e) =>
                  setNewTask({ ...newTask, priority: e.target.value })
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <label>
              Due Date
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              />
            </label>
            <button className="primary-button" type="submit" disabled={creating}>
              {creating ? 'Saving...' : 'Save Task'}
            </button>
          </form>

          <form className="card form-card" onSubmit={createDocument}>
            <div className="card-header">
              <h2>Create Document</h2>
            </div>
            <label>
              Title
              <input
                required
                value={newDoc.title}
                onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
              />
            </label>
            <label>
              Document Type
              <input
                required
                value={newDoc.documentType}
                onChange={(e) =>
                  setNewDoc({ ...newDoc, documentType: e.target.value })
                }
              />
            </label>
            <label>
              Status
              <select
                value={newDoc.status}
                onChange={(e) => setNewDoc({ ...newDoc, status: e.target.value })}
              >
                <option>Draft</option>
                <option>Review</option>
                <option>Approved</option>
                <option>Filed</option>
              </select>
            </label>
            <label>
              Case
              <select
                value={newDoc.caseId}
                onChange={(e) => setNewDoc({ ...newDoc, caseId: e.target.value })}
              >
                <option value="">(optional)</option>
                {cases.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>
            <button className="primary-button" type="submit" disabled={creating}>
              {creating ? 'Saving...' : 'Save Document'}
            </button>
          </form>
        </div>
    </main>
  );

  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <div className="app-header-main">
            <div>
              <h1>Legal Tech Dashboard</h1>
              <p className="app-subtitle">
                Matters, documents, and tasks in one place.
              </p>
            </div>
          </div>
          <nav className="app-nav">
            <NavLink end to="/" className="nav-link">
              Overview
            </NavLink>
            <NavLink to="/cases" className="nav-link">
              Cases
            </NavLink>
            <NavLink to="/documents" className="nav-link">
              Documents
            </NavLink>
            <NavLink to="/tasks" className="nav-link">
              Tasks
            </NavLink>
          </nav>
        </header>
        {content}
      </div>
    </BrowserRouter>
  );
}

export default App;
