"use client"

import React from "react"
import { Group, Student } from "@/type"

interface Props {
    groups: Group[]
    students: Student[]
    filteredGroups: Group[]
    selectedGroup: number | null
    setSelectedGroup: (id: number | null) => void
}

export default function Groups({ groups, students, filteredGroups, selectedGroup, setSelectedGroup }: Props) {
    return (
        <div className="groups">
            {filteredGroups.map((group) => (
                <div
                    key={group.id}
                    className={`card ${selectedGroup === group.id ? "activeCard" : ""}`}
                    onClick={() => setSelectedGroup(group.id)}
                >
                    <h2>{group.name}</h2>
                    <p>{students.filter((s) => s.group_id === group.id).length} students</p>
                </div>
            ))}
        </div>
    )
}
