"use client"

import React from "react"
import { Student } from "@/type"

interface Props {
    students: Student[]
    deleteStudent: (id: number) => void
    toggleActive: (student: Student) => void
}

export default function StudentTable({ students, deleteStudent, toggleActive }: Props) {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Fullname</th>
                    <th>Age</th>
                    <th>Email</th>
                    <th>Active</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {students.map((student) => (
                    <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.fullname}</td>
                        <td>{student.age}</td>
                        <td>{student.email}</td>
                        <td>
                            <input type="checkbox" checked={student.active} onChange={() => toggleActive(student)} />
                        </td>
                        <td>
                            <button className="delete" onClick={() => deleteStudent(student.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
