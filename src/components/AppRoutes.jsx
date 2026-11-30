import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import ErrorBoundary from './ErrorBoundary'

const Overview = lazy(() => import('../pages/Overview'))
const Today = lazy(() => import('../pages/Today'))
const Scheduled = lazy(() => import('../pages/Scheduled'))
const FlaggedView = lazy(() => import('../pages/FlaggedView'))
const ListView = lazy(() => import('../pages/ListView'))
const Settings = lazy(() => import('../pages/Settings'))


export default function AppRoutes({
  search,
  tasks,
  lists,
  listStyles,
  openTask,
  blankTask,
  toggleComplete,
  toggleFlag,
  deleteTask,
  removeList,
}) {
return (
    <ErrorBoundary>
      <Suspense fallback={<div className="view-fallback">Loading view...</div>}>
        <Routes>
          <Route
            path="/"
            element={
              <Overview
                searchTerm={search}
                openTask={openTask}
                deleteTask={deleteTask}
                listStyles={listStyles}
              />
            }
          />
          <Route
            path="/today"
            element={
              <Today
                searchTerm={search}
                openTask={openTask}
                deleteTask={deleteTask}
                blankTask={blankTask}
                listStyles={listStyles}
              />
            }
          />
          <Route
            path="/scheduled"
            element={
              <Scheduled
                searchTerm={search}
                openTask={openTask}
                deleteTask={deleteTask}
                blankTask={blankTask}
                listStyles={listStyles}
              />
            }
          />
          <Route
            path="/flagged"
            element={
              <FlaggedView
                tasks={tasks}
                openTask={openTask}
                blankTask={blankTask}
                toggleComplete={toggleComplete}
                toggleFlag={toggleFlag}
                deleteTask={deleteTask}
              />
            }
          />
          <Route
            path="/list/:listName"
            element={
              <ListView
                tasks={tasks}
                lists={lists}
                listStyles={listStyles}
                openTask={openTask}
                blankTask={blankTask}
                toggleComplete={toggleComplete}
                toggleFlag={toggleFlag}
                deleteTask={deleteTask}
                removeList={removeList}
              />
            }
          />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
