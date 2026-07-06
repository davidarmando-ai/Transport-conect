import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockService } from '../../data/mockService';
import type { Student } from '../../types';
import { StudentRow } from '../../components/StudentRow/StudentRow';
import { Header } from '../../components/Header/Header';
import { AnimatedPage, itemVariants } from '../../components/AnimatedPage/AnimatedPage';
import { Modal } from '../../components/Modal/Modal';
import { useToast } from '../../context/ToastContext';

const statusFilters = ['all', 'present', 'absent', 'pending'] as const;

export function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', grade: '', route: 'A' });
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    mockService.getStudents().then((res) => setStudents(res.data.items));
  }, []);

  const filtered = students.filter((s) => {
    if (filter !== 'all' && s.status !== filter) return false;
    if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleAddStudent = async () => {
    if (!form.name.trim()) { addToast('Please enter a student name', 'error'); return; }
    setSaving(true);
    await mockService.addStudent(form);
    const res = await mockService.getStudents();
    setStudents(res.data.items);
    setSaving(false);
    setModalOpen(false);
    setForm({ name: '', grade: '', route: 'A' });
    addToast(`${form.name} enrolled successfully!`, 'success');
  };

  const handleStatusToggle = async (student: Student) => {
    const next = student.status === 'present' ? 'absent' : student.status === 'absent' ? 'pending' : 'present';
    await mockService.updateStudentStatus(student.id, next);
    const res = await mockService.getStudents();
    setStudents(res.data.items);
    addToast(`${student.name} marked as ${next}`, 'info');
  };

  return (
    <AnimatedPage>
      <div className="dashboard-layout">
        <Header title="Students" subtitle={`${students.length} total · ${students.filter(s => s.status === 'present').length} present`} liveCount={0} />
        <div className="dashboard-content">
          <div className="panel-card" style={{ gridColumn: '1 / -1' }}>
            <div className="page-toolbar">
              <input
                className="search-input"
                placeholder="Search students by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="filter-group">
                {statusFilters.map((f) => (
                  <button
                    key={f}
                    className={`filter-btn${filter === f ? ' filter-btn-active' : ''}`}
                    onClick={() => setFilter(f)}
                  >
                    {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
              <button className="add-btn" onClick={() => setModalOpen(true)}>+ Add Student</button>
            </div>
            <div className="student-list">
              {filtered.length === 0 ? (
                <div className="empty-state">No students match your filters</div>
              ) : (
                filtered.map((s, i) => (
                  <motion.div key={s.id} variants={itemVariants} initial="hidden" animate="visible" custom={i} onClick={() => handleStatusToggle(s)} style={{ cursor: 'pointer' }}>
                    <StudentRow student={s} />
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add New Student">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" placeholder="e.g. Olivia Brown" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Grade</label>
            <select className="form-input" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
              {['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'].map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Route</label>
            <select className="form-input" value={form.route} onChange={(e) => setForm({ ...form, route: e.target.value })}>
              {['A', 'B', 'C', 'D'].map((r) => (
                <option key={r} value={r}>Route {r}</option>
              ))}
            </select>
          </div>
          <div className="form-actions">
            <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleAddStudent} disabled={saving}>
              {saving ? 'Saving...' : 'Enroll Student'}
            </button>
          </div>
        </Modal>
      </div>
    </AnimatedPage>
  );
}
