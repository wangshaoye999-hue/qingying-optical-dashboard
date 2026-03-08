import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import StudentList from './pages/StudentList';
import Profile from './pages/Profile';
import StudentEntry from './pages/StudentEntry';
import BatchImport from './pages/BatchImport';
import Favorites from './pages/Favorites';
import StudentDetail from './pages/StudentDetail';
import AddDetectionRecord from './pages/AddDetectionRecord';
import EditStudent from './pages/EditStudent';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="students" element={<StudentList />} />
          <Route path="students/entry" element={<StudentEntry />} />
          <Route path="students/import" element={<BatchImport />} />
          <Route path="students/detail/:id" element={<StudentDetail />} />
          <Route path="students/add-record/:id" element={<AddDetectionRecord />} />
          <Route path="students/edit/:id" element={<EditStudent />} />
          <Route path="profile" element={<Profile />} />
          <Route path="profile/favorites" element={<Favorites />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
