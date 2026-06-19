export interface Group {
  id: number
  name: string
}

export interface Student {
  id: number
  fullname: string
  age: number
  email: string
  active: boolean
  group_id: number
}