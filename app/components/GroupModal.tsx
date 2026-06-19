"use client"

import React from "react"

interface Props {
    visible: boolean
    groupName: string
    setGroupName: (v: string) => void
    onSave: () => void
    onClose: () => void
}

export default function GroupModal({ visible, groupName, setGroupName, onSave, onClose }: Props) {
    if (!visible) return null

    return (
        <div className="overlay">
            <div className="modal">
                <h2>Add Group</h2>
                <input placeholder="Group name" value={groupName} onChange={(e) => setGroupName(e.target.value)} />
                <button onClick={onSave}>Save</button>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    )
}
