import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import AddTask from './pages/AddTask'
import ViewTask from './pages/ViewTask'
import UpdateTask from './pages/UpdateTask'
import DeleteTask from './pages/DeleteTask'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddTask />} />
          <Route path="/view/:id" element={<ViewTask />} />
          <Route path="/update/:id" element={<UpdateTask />} />
          <Route path="/delete/:id" element={<DeleteTask />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
