import { getStudents, createStudent, updateStudent, deleteStudent, getNotifications } from '@/lib/actions'

export default async function StudentsPage({
                                               searchParams,
                                           }: {
    searchParams?: Promise<{ query?: string; editId?: string }> | { query?: string; editId?: string }
}) {
    const resolvedParams = await searchParams
    const query = resolvedParams?.query || ''
    const editId = resolvedParams?.editId || ''

    const students = await getStudents(query)
    const notifications = await getNotifications()
    const activeCount = students.filter((s) => s.status === 'Active').length

    const editingStudent = editId ? students.find((s) => s.id === editId) : null

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

            {/* Sidebar */}
            <aside style={{ width: '280px', backgroundColor: '#1e293b', color: '#fff', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.025em', color: '#38bdf8', margin: 0 }}>
                        EduDashboard
                    </h2>
                    <p style={{ fontSize: '0.825rem', color: '#94a3b8', margin: '0.25rem 0 0 0' }}>Student Management System</p>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <a
                        href="/students"
                        style={{
                            padding: '0.75rem 1rem',
                            borderRadius: '0.5rem',
                            backgroundColor: '#334155',
                            color: '#fff',
                            textDecoration: 'none',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                        }}
                    >
                        🎓 Students List
                    </a>
                    <a
                        href="/attendance"
                        style={{
                            padding: '0.75rem 1rem',
                            borderRadius: '0.5rem',
                            color: '#94a3b8',
                            textDecoration: 'none',
                            fontWeight: '500',
                            fontSize: '0.9rem',
                        }}
                    >
                        📋 Attendance Log
                    </a>
                </nav>

                {/* Live Notifications Feed */}
                <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #334155' }}>
                    <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#94a3b8', margin: '0 0 0.75rem 0', letterSpacing: '0.05em' }}>
                        🔔 Recent Activity
                    </h4>
                    {notifications.length === 0 ? (
                        <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>No recent alerts.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                            {notifications.map((n) => (
                                <div key={n.id} style={{ backgroundColor: '#0f172a', padding: '0.625rem 0.75rem', borderRadius: '0.375rem', borderLeft: '3px solid #38bdf8' }}>
                                    <p style={{ margin: 0, fontSize: '0.775rem', color: '#e2e8f0' }}>{n.message}</p>
                                    <span style={{ fontSize: '0.675rem', color: '#64748b' }}>
                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>

                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: '800', margin: 0, color: '#0f172a' }}>
                            Students Overview
                        </h1>
                        <p style={{ color: '#64748b', margin: '0.25rem 0 0 0' }}>
                            Manage student registrations and view live status updates.
                        </p>
                    </div>
                </header>

                {/* Stats Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
                        <span style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: '500' }}>Total Students</span>
                        <p style={{ fontSize: '1.875rem', fontWeight: '700', margin: '0.5rem 0 0 0', color: '#0f172a' }}>{students.length}</p>
                    </div>
                    <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
                        <span style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: '500' }}>Active Enrollment</span>
                        <p style={{ fontSize: '1.875rem', fontWeight: '700', margin: '0.5rem 0 0 0', color: '#16a34a' }}>{activeCount}</p>
                    </div>
                </div>

                {/* Form and Table */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start' }}>

                    {/* Add / Edit Form */}
                    <div style={{ backgroundColor: '#fff', padding: '1.75rem', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                            <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: '700' }}>
                                {editingStudent ? '✏️ Edit Student' : '➕ Add New Student'}
                            </h3>
                            {editingStudent && (
                                <a
                                    href="/students"
                                    style={{ fontSize: '0.8rem', color: '#64748b', textDecoration: 'none', fontWeight: '600' }}
                                >
                                    Cancel
                                </a>
                            )}
                        </div>

                        <form
                            action={editingStudent ? updateStudent.bind(null, editingStudent.id) : createStudent}
                            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                        >
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.375rem', color: '#334155' }}>
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    key={editingStudent?.id || 'new-name'}
                                    defaultValue={editingStudent?.name || ''}
                                    required
                                    placeholder="e.g. John Doe"
                                    style={{
                                        width: '100%',
                                        padding: '0.625rem 0.875rem',
                                        borderRadius: '0.375rem',
                                        border: '1px solid #cbd5e1',
                                        fontSize: '0.875rem',
                                        outline: 'none',
                                        boxSizing: 'border-box',
                                    }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.375rem', color: '#334155' }}>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    key={editingStudent?.id || 'new-email'}
                                    defaultValue={editingStudent?.email || ''}
                                    required
                                    placeholder="john@example.com"
                                    style={{
                                        width: '100%',
                                        padding: '0.625rem 0.875rem',
                                        borderRadius: '0.375rem',
                                        border: '1px solid #cbd5e1',
                                        fontSize: '0.875rem',
                                        outline: 'none',
                                        boxSizing: 'border-box',
                                    }}
                                />
                            </div>

                            {editingStudent && (
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.375rem', color: '#334155' }}>
                                        Status
                                    </label>
                                    <select
                                        name="status"
                                        defaultValue={editingStudent.status}
                                        style={{
                                            width: '100%',
                                            padding: '0.625rem 0.875rem',
                                            borderRadius: '0.375rem',
                                            border: '1px solid #cbd5e1',
                                            fontSize: '0.875rem',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                        }}
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            )}

                            <button
                                type="submit"
                                style={{
                                    padding: '0.75rem 1rem',
                                    backgroundColor: editingStudent ? '#16a34a' : '#2563eb',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '0.375rem',
                                    fontWeight: '600',
                                    fontSize: '0.875rem',
                                    cursor: 'pointer',
                                    marginTop: '0.5rem',
                                }}
                            >
                                {editingStudent ? 'Update Student' : '+ Save Student'}
                            </button>
                        </form>
                    </div>

                    {/* Table Container */}
                    <div style={{ backgroundColor: '#fff', borderRadius: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', overflow: 'hidden' }}>

                        {/* Search Bar */}
                        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                            <form method="GET" action="/students" style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="text"
                                    name="query"
                                    defaultValue={query}
                                    placeholder="Search students by name or email..."
                                    style={{
                                        flex: 1,
                                        padding: '0.5rem 0.75rem',
                                        borderRadius: '0.375rem',
                                        border: '1px solid #cbd5e1',
                                        fontSize: '0.875rem',
                                        outline: 'none',
                                    }}
                                />
                                <button
                                    type="submit"
                                    style={{
                                        padding: '0.5rem 1rem',
                                        backgroundColor: '#0f172a',
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '0.375rem',
                                        fontSize: '0.875rem',
                                        cursor: 'pointer',
                                        fontWeight: '600',
                                    }}
                                >
                                    Search
                                </button>
                                {query && (
                                    <a
                                        href="/students"
                                        style={{
                                            padding: '0.5rem 0.75rem',
                                            backgroundColor: '#f1f5f9',
                                            color: '#475569',
                                            border: '1px solid #cbd5e1',
                                            borderRadius: '0.375rem',
                                            fontSize: '0.875rem',
                                            textDecoration: 'none',
                                            fontWeight: '500',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                        }}
                                    >
                                        Clear
                                    </a>
                                )}
                            </form>
                        </div>

                        {students.length === 0 ? (
                            <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
                                <p style={{ margin: 0, fontWeight: '500' }}>No matching students found.</p>
                            </div>
                        ) : (
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
                                <thead>
                                <tr style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                                    <th style={{ padding: '0.875rem 1.5rem', fontWeight: '600' }}>Name</th>
                                    <th style={{ padding: '0.875rem 1.5rem', fontWeight: '600' }}>Email</th>
                                    <th style={{ padding: '0.875rem 1.5rem', fontWeight: '600' }}>Attendance Rate</th>
                                    <th style={{ padding: '0.875rem 1.5rem', fontWeight: '600' }}>Status</th>
                                    <th style={{ padding: '0.875rem 1.5rem', fontWeight: '600', textAlign: 'right' }}>Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                {students.map((student) => {

                                    // Calculate weighted attendance rate (Present = 100%, Late = 50%, Absent = 0%)
                                    const totalLogs = student.Attendance?.length || 0

                                    const attendancePoints = student.Attendance?.reduce((total, log) => {
                                        if (log.status === 'Present') return total + 1.0
                                        if (log.status === 'Late') return total + 0.5
                                        return total
                                    }, 0) || 0

                                    const rate = totalLogs > 0 ? Math.round((attendancePoints / totalLogs) * 100) : null

                                    return (
                                        <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                            <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: '#0f172a' }}>{student.name}</td>
                                            <td style={{ padding: '1rem 1.5rem', color: '#475569' }}>{student.email}</td>
                                            <td style={{ padding: '1rem 1.5rem' }}>
                                                {rate !== null ? (
                                                    <span
                                                        style={{
                                                            padding: '0.25rem 0.5rem',
                                                            borderRadius: '0.375rem',
                                                            fontSize: '0.75rem',
                                                            fontWeight: '700',
                                                            backgroundColor: rate >= 80 ? '#f0fdf4' : rate >= 50 ? '#fefce8' : '#fef2f2',
                                                            color: rate >= 80 ? '#15803d' : rate >= 50 ? '#a16207' : '#b91c1c',
                                                            border: `1px solid ${rate >= 80 ? '#bbf7d0' : rate >= 50 ? '#fef08a' : '#fecaca'}`,
                                                        }}
                                                    >
                              {rate}% Present
                            </span>
                                                ) : (
                                                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>No logs yet</span>
                                                )}
                                            </td>
                                            <td style={{ padding: '1rem 1.5rem' }}>
                          <span
                              style={{
                                  padding: '0.25rem 0.625rem',
                                  borderRadius: '9999px',
                                  fontSize: '0.75rem',
                                  fontWeight: '600',
                                  backgroundColor: student.status === 'Active' ? '#dcfce7' : '#f1f5f9',
                                  color: student.status === 'Active' ? '#15803d' : '#475569',
                              }}
                          >
                            {student.status}
                          </span>
                                            </td>
                                            <td style={{ padding: '1rem 1.5rem', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                                <a
                                                    href={`/students?editId=${student.id}`}
                                                    style={{
                                                        padding: '0.375rem 0.75rem',
                                                        backgroundColor: '#eff6ff',
                                                        color: '#2563eb',
                                                        border: '1px solid #dbeafe',
                                                        borderRadius: '0.375rem',
                                                        fontWeight: '600',
                                                        fontSize: '0.75rem',
                                                        textDecoration: 'none',
                                                    }}
                                                >
                                                    Edit
                                                </a>
                                                <form action={deleteStudent.bind(null, student.id)} style={{ display: 'inline' }}>
                                                    <button
                                                        type="submit"
                                                        style={{
                                                            padding: '0.375rem 0.75rem',
                                                            backgroundColor: '#fef2f2',
                                                            color: '#dc2626',
                                                            border: '1px solid #fee2e2',
                                                            borderRadius: '0.375rem',
                                                            fontWeight: '600',
                                                            fontSize: '0.75rem',
                                                            cursor: 'pointer',
                                                        }}
                                                    >
                                                        Delete
                                                    </button>
                                                </form>
                                            </td>
                                        </tr>
                                    )
                                })}
                                </tbody>
                            </table>
                        )}
                    </div>

                </div>
            </main>
        </div>
    )
}