"use client"

import React from "react"
import { Group } from "@/type"

interface Props {
    visible: boolean
    fullname: string
    setFullname: (v: string) => void
    age: string
    setAge: (v: string) => void
    email: string
    setEmail: (v: string) => void
    groupId: string
    setGroupId: (v: string) => void
    groups: Group[]
    onSave: () => void
    onClose: () => void
}

export default function StudentModal({ visible, fullname, setFullname, age, setAge, email, setEmail, groupId, setGroupId, groups, onSave, onClose }: Props) {
    if (!visible) return null

    return (
        <div className="overlay">
            <div className="modal">
                <h2>Add Student</h2>

                <input placeholder="Fullname" value={fullname} onChange={(e) => setFullname(e.target.value)} />

                <input placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />

                <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

                <select value={groupId} onChange={(e) => setGroupId(e.target.value)}>
                    <option value="">Select Group</option>
                    {groups.map((g) => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                </select>

                <button onClick={onSave}>Save</button>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    )
}
