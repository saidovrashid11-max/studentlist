"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/supabase/clients"
import { Group, Student } from "@/type"
import TopBar from "./components/TopBar"
import Groups from "./components/Groups"
import StudentTable from "./components/StudentTable"
import GroupModal from "./components/GroupModal"
import StudentModal from "./components/StudentModal"

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    try {
      document.documentElement.setAttribute("data-theme", theme)
    } catch (e) { }
  }, [theme])

  function toggleTheme() {
    setTheme((t) => (t === "light" ? "dark" : "light"))
  }

  const [groups, setGroups] = useState<Group[]>([])
  const [students, setStudents] = useState<Student[]>([])

  const [selectedGroup, setSelectedGroup] = useState<number | null>(null)

  const [search, setSearch] = useState("")

  const [groupModal, setGroupModal] = useState(false)

  const [studentModal, setStudentModal] = useState(false)

  const [groupName, setGroupName] = useState("")

  const [fullname, setFullname] = useState("")

  const [age, setAge] = useState("")

  const [email, setEmail] = useState("")

  const [groupId, setGroupId] = useState("")
  console.log(
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

  async function getGroups() {
    const { data } = await supabase.from("groups").select("*")
    setGroups(data || [])
  }

  async function getStudents() {
    const { data } = await supabase.from("students").select("*")
    setStudents(data || [])
  }

  useEffect(() => {
    getGroups()
    getStudents()
  }, [])

  async function addGroup() {
    if (!groupName) return
    await supabase.from("groups").insert({ name: groupName })
    setGroupName("")
    setGroupModal(false)
    getGroups()
  }

  async function addStudent() {
    await supabase.from("students").insert({
      fullname,
      age: Number(age),
      email,
      active: true,
      group_id: Number(groupId),
    })
    setFullname("")
    setAge("")
    setEmail("")
    setGroupId("")
    setStudentModal(false)
    getStudents()
  }

  async function deleteStudent(id: number) {
    await supabase.from("students").delete().eq("id", id)
    getStudents()
  }

  async function toggleActive(student: Student) {
    await supabase.from("students").update({ active: !student.active }).eq("id", student.id)
    getStudents()
  }

  const filteredGroups = groups.filter((g) => g.name.toLowerCase().includes(search.toLowerCase()))

  const filteredStudents = selectedGroup === null ? students : students.filter((s) => s.group_id === selectedGroup)

  return (
    <div className="container">
      <TopBar
        search={search}
        setSearch={setSearch}
        onAddGroup={() => setGroupModal(true)}
        onAddStudent={() => setStudentModal(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <Groups groups={groups} students={students} filteredGroups={filteredGroups} selectedGroup={selectedGroup} setSelectedGroup={setSelectedGroup} />

      <StudentTable students={filteredStudents} deleteStudent={deleteStudent} toggleActive={toggleActive} />

      <GroupModal visible={groupModal} groupName={groupName} setGroupName={setGroupName} onSave={addGroup} onClose={() => setGroupModal(false)} />

      <StudentModal visible={studentModal} fullname={fullname} setFullname={setFullname} age={age} setAge={setAge} email={email} setEmail={setEmail} groupId={groupId} setGroupId={setGroupId} groups={groups} onSave={addStudent} onClose={() => setStudentModal(false)} />
    </div>

    
  )
}