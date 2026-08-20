'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// Fetch recent notifications
export async function getNotifications() {
    try {
        return await prisma.notification.findMany({
            orderBy: { createdAt: 'desc' },
            take: 5,
        })
    } catch (error) {
        console.error('Failed to fetch notifications:', error)
        return []
    }
}

// Fetch students with optional name/email query search
export async function getStudents(query?: string) {
    try {
        return await prisma.student.findMany({
            where: query
                ? {
                    OR: [
                        { name: { contains: query, mode: 'insensitive' } },
                        { email: { contains: query, mode: 'insensitive' } },
                    ],
                }
                : undefined,
            include: {
                Attendance: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        })
    } catch (error) {
        console.error('Failed to fetch students:', error)
        throw new Error('Could not retrieve students.')
    }
}

// Create a new student + Trigger Notification
export async function createStudent(formData: FormData) {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const status = (formData.get('status') as string) || 'Active'

    if (!name || !email) {
        throw new Error('Name and email are required.')
    }

    const student = await prisma.student.create({
        data: { name, email, status },
    })

    await prisma.notification.create({
        data: { message: `New student enrolled: ${student.name}` },
    })

    revalidatePath('/students')
    revalidatePath('/attendance')
}

// Delete a student + Trigger Notification
export async function deleteStudent(id: string) {
    const student = await prisma.student.delete({
        where: { id },
    })

    await prisma.notification.create({
        data: { message: `Student removed: ${student.name}` },
    })

    revalidatePath('/students')
    revalidatePath('/attendance')
}

// Mark attendance for a student + Trigger Notification on Absence/Late
export async function recordAttendance(formData: FormData) {
    const studentId = formData.get('studentId') as string
    const status = formData.get('status') as string

    if (!studentId || !status) {
        throw new Error('Student and status are required.')
    }

    const attendance = await prisma.attendance.create({
        data: { studentId, status },
        include: { student: true },
    })

    if (status === 'Absent' || status === 'Late') {
        await prisma.notification.create({
            data: {
                message: `${attendance.student.name} was marked ${status.toUpperCase()} today.`,
            },
        })
    }

    revalidatePath('/attendance')
    revalidatePath('/students')
}

// Fetch attendance logs with optional student search and status filter
export async function getAttendanceLogs(query?: string, status?: string) {
    try {
        const whereClause: any = {}

        if (query) {
            whereClause.student = {
                name: { contains: query, mode: 'insensitive' },
            }
        }

        if (status && status !== 'All') {
            whereClause.status = status
        }

        return await prisma.attendance.findMany({
            where: whereClause,
            include: { student: true },
            orderBy: { date: 'desc' },
        })
    } catch (error) {
        console.error('Failed to fetch attendance logs:', error)
        throw new Error('Could not retrieve attendance logs.')
    }
}

// Update an existing student + Trigger Notification
export async function updateStudent(id: string, formData: FormData) {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const status = (formData.get('status') as string) || 'Active'

    if (!name || !email) {
        throw new Error('Name and email are required.')
    }

    const student = await prisma.student.update({
        where: { id },
        data: { name, email, status },
    })

    await prisma.notification.create({
        data: { message: `Updated details for student: ${student.name}` },
    })

    revalidatePath('/students')
    revalidatePath('/attendance')
}