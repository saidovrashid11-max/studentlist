"use client"

import React from "react"

interface Props {
    search: string
    setSearch: (v: string) => void
    onAddGroup: () => void
    onAddStudent: () => void
    theme: "light" | "dark"
    toggleTheme: () => void
}

export default function TopBar({ search, setSearch, onAddGroup, onAddStudent, theme, toggleTheme }: Props) {
    return (
        <div className="top">
            <div className="logo">Students</div>

            <input
                placeholder="Search group..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={onAddGroup}>Add Group</button>

            <button onClick={onAddStudent}>Add Student</button>

            <button onClick={toggleTheme} aria-label="Toggle theme" style={{ marginLeft: 8 }}>
                {theme === "light" ? "Dark" : "Light"}
            </button>
        </div>
    )
}
