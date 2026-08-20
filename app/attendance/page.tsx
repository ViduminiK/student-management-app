import { getStudents, getAttendanceLogs, recordAttendance, getNotifications } from '@/lib/actions'

export default async function AttendancePage({
                                                 searchParams,
                                             }: {
    searchParams?: Promise<{ query?: string; status?: string }> | { query?: string; status?: string }
}) {
    const resolvedParams = await searchParams
    const query = resolvedParams?.query || ''
    const status = resolvedParams?.status || 'All'

    const students = await getStudents()
    const logs = await getAttendanceLogs(query, status)
    const notifications = await getNotifications()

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
                            color: '#94a3b8',
                            textDecoration: 'none',
                            fontWeight: '500',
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
                            backgroundColor: '#334155',
                            color: '#fff',
                            textDecoration: 'none',
                            fontWeight: '600',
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
                <header style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: '800', margin: 0 }}>Attendance Management</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0' }}>Record daily student presence and review logged history.</p>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start' }}>

                    {/* Record Form */}
                    <div style={{ backgroundColor: '#fff', padding: '1.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ margin: '0 0 1.25rem 0', fontSize: '1.125rem', fontWeight: '700' }}>Mark Attendance</h3>
                        <form action={recordAttendance} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.375rem', color: '#334155' }}>Select Student</label>
                                <select
                                    name="studentId"
                                    required
                                    style={{ width: '100%', padding: '0.625rem', borderRadius: '0.375rem', border: '1px solid #cbd5e1', fontSize: '0.875rem' }}
                                >
                                    <option value="">-- Choose Student --</option>
                                    {students.map((student) => (
                                        <option key={student.id} value={student.id}>
                                            {student.name} ({student.email})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.375rem', color: '#334155' }}>Status</label>
                                <select
                                    name="status"
                                    required
                                    style={{ width: '100%', padding: '0.625rem', borderRadius: '0.375rem', border: '1px solid #cbd5e1', fontSize: '0.875rem' }}
                                >
                                    <option value="Present">Present</option>
                                    <option value="Absent">Absent</option>
                                    <option value="Late">Late</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                style={{
                                    padding: '0.75rem 1rem',
                                    backgroundColor: '#2563eb',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '0.375rem',
                                    fontWeight: '600',
                                    fontSize: '0.875rem',
                                    cursor: 'pointer',
                                }}
                            >
                                Log Status
                            </button>
                        </form>
                    </div>

                    {/* Logs Table & Filter Bar */}
                    <div style={{ backgroundColor: '#fff', borderRadius: '0.75rem', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', overflow: 'hidden' }}>

                        {/* Filter controls */}
                        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                            <form method="GET" action="/attendance" style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="text"
                                    name="query"
                                    defaultValue={query}
                                    placeholder="Filter by student name..."
                                    style={{
                                        flex: 1,
                                        padding: '0.5rem 0.75rem',
                                        borderRadius: '0.375rem',
                                        border: '1px solid #cbd5e1',
                                        fontSize: '0.875rem',
                                        outline: 'none',
                                    }}
                                />
                                <select
                                    name="status"
                                    defaultValue={status}
                                    style={{
                                        padding: '0.5rem 0.75rem',
                                        borderRadius: '0.375rem',
                                        border: '1px solid #cbd5e1',
                                        fontSize: '0.875rem',
                                        outline: 'none',
                                    }}
                                >
                                    <option value="All">All Statuses</option>
                                    <option value="Present">Present</option>
                                    <option value="Absent">Absent</option>
                                    <option value="Late">Late</option>
                                </select>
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
                                    Filter
                                </button>
                                {(query || status !== 'All') && (
                                    <a
                                        href="/attendance"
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

                        {logs.length === 0 ? (
                            <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
                                <p style={{ margin: 0, fontWeight: '500' }}>No matching logs found.</p>
                            </div>
                        ) : (
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
                                <thead>
                                <tr style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                                    <th style={{ padding: '0.875rem 1.5rem', fontWeight: '600' }}>Student</th>
                                    <th style={{ padding: '0.875rem 1.5rem', fontWeight: '600' }}>Date & Time</th>
                                    <th style={{ padding: '0.875rem 1.5rem', fontWeight: '600' }}>Status</th>
                                </tr>
                                </thead>
                                <tbody>
                                {logs.map((log) => (
                                    <tr key={log.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                        <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: '#0f172a' }}>{log.student.name}</td>
                                        <td style={{ padding: '1rem 1.5rem', color: '#64748b' }}>
                                            {new Date(log.date).toLocaleString()}
                                        </td>
                                        <td style={{ padding: '1rem 1.5rem' }}>
                        <span
                            style={{
                                padding: '0.25rem 0.625rem',
                                borderRadius: '9999px',
                                fontSize: '0.75rem',
                                fontWeight: '600',
                                backgroundColor:
                                    log.status === 'Present' ? '#dcfce7' : log.status === 'Late' ? '#fef9c3' : '#fee2e2',
                                color:
                                    log.status === 'Present' ? '#15803d' : log.status === 'Late' ? '#a16207' : '#b91c1c',
                            }}
                        >
                          {log.status}
                        </span>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        )}
                    </div>

                </div>
            </main>
        </div>
    )
}