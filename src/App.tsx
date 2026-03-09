import { useState, useEffect } from "react"

export default function HomePage() {
  const [info, setInfo] = useState<any>(null)
  const [age, setAge] = useState<any>(null)
  const [skills, setSkills] = useState<any>(null)
  const [birthday, setBirthday] = useState<any>(null)
  const [favoriteFoods, setFavoriteFoods] = useState<any>(null)

  useEffect(() => {
    async function getInfo() {
      const result = await fetch("http://localhost:5000/getInfo")
      const response = await result.json()
      setInfo(response)
    }
    getInfo()
  }, [])

  useEffect(() => {
    async function getAge() {
      const result = await fetch("http://localhost:5000/getAge")
      const response = await result.json()
      setAge(response)
    }
    getAge()
  }, [])

  useEffect(() => {
    async function getSkills() {
      const result = await fetch("http://localhost:5000/getSkills")
      const response = await result.json()
      setSkills(response)
    }
    getSkills()
  }, [])

  useEffect(() => {
    async function getBirthday() {
      const result = await fetch("http://localhost:5000/getBirthday")
      const response = await result.json()
      setBirthday(response)
    }
    getBirthday()
  }, [])

  useEffect(() => {
    async function getFavoriteFoods() {
      const result = await fetch("http://localhost:5000/getFavoriteFoods")
      const response = await result.json()
      setFavoriteFoods(response)
    }
    getFavoriteFoods()
  }, [])

  return (
    <>
      <h1>Student Information</h1>
      
      <h2>Full Information</h2>
      <p>Name: {info?.name}</p>
      <p>Course: {info?.course}</p>
      <p>Year Level: {info?.yearLevel}</p>
      <p>Motto: {info?.motto}</p>

      <h2>Age & School</h2>
      <p>Age: {age?.age}</p>
      <p>Year Level: {age?.yearLevel}</p>
      <p>School: {age?.school}</p>

      <h2>Skills & Hobbies</h2>
      <p>Skills: {skills?.skills?.join(", ")}</p>
      <p>Hobbies: {skills?.hobbies?.join(", ")}</p>

      <h2>Birthday</h2>
      <p>Birthday: {birthday?.birthday}</p>

      <h2>Favorite Foods</h2>
      <p>Favorite Foods: {favoriteFoods?.favoriteFoods?.join(", ")}</p>
    </>
  )
}
