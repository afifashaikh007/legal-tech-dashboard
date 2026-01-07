import React from 'react';
import DocumentStatusPie from '../components/DocumentStatusPie';
import TaskStatusBar from '../components/TaskStatusBar';
import CaseTable from '../components/CaseTable';
import TaskTable from '../components/TaskTable';
import DocumentTable from '../components/DocumentTable';

function DashboardPage({
  cases,
  tasks,
  documents,
  onUpdateTaskStatus,
  onDeleteTask,
  onUpdateDocumentStatus,
  onDeleteDocument,
}) {
  return (
    <>
      <section className="page-header">
        <h1>Overview</h1>
        <p>Snapshot of your matters, documents, and tasks.</p>
      </section>

      <div className="grid">
        <DocumentStatusPie documents={documents} />
        <TaskStatusBar tasks={tasks} />
      </div>

      <div className="grid three-col">
        <CaseTable cases={cases} />
        <TaskTable
          tasks={tasks}
          onUpdateStatus={onUpdateTaskStatus}
          onDelete={onDeleteTask}
        />
        <DocumentTable
          documents={documents}
          onUpdateStatus={onUpdateDocumentStatus}
          onDelete={onDeleteDocument}
        />
      </div>
    </>
  );
}

export default DashboardPage;


