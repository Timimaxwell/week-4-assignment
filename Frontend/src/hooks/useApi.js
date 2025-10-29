"use client"

import { useState } from "react"

export const useApi = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async (url) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const result = await response.json()
      if (result.success) {
        setLoading(false)
        return result.data
      } else {
        throw new Error(result.message || "API error")
      }
    } catch (err) {
      setError(err.message)
      setLoading(false)
      return null
    }
  }

  return { loading, error, fetchData }
}
