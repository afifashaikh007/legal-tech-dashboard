import React from 'react';
import TaskTable from '../components/TaskTable';
import TaskStatusBar from '../components/TaskStatusBar';

function TasksPage({ tasks, onUpdateStatus, onDelete }) {
  return (
    <>
      <section className="page-header">
        <h1>Tasks</h1>
        <p>Deadlines and todos across your cases.</p>
      </section>
      <div className="grid">
        <TaskStatusBar tasks={tasks} />
        <TaskTable
          tasks={tasks}
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
        />
      </div>
    </>
  );
}

export default TasksPage;


