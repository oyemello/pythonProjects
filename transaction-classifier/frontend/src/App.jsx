import { useState, useEffect } from 'react'
import axios from 'axios'
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card'
import { Button } from './components/ui/button'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTransactions()
  }, [])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:8000/transactions')
      setTransactions(response.data)
    } catch (error) {
      console.error('Error fetching transactions:', error)
    } finally {
      setLoading(false)
    }
  }

  const categoryColors = {
    "Food & Dining": "bg-orange-100 text-orange-800",
    "Gas & Fuel": "bg-yellow-100 text-yellow-800",
    "Entertainment": "bg-purple-100 text-purple-800",
    "Health & Fitness": "bg-green-100 text-green-800",
    "Shopping": "bg-pink-100 text-pink-800",
    "Transportation": "bg-blue-100 text-blue-800",
    "Subscriptions": "bg-indigo-100 text-indigo-800",
    "Other": "bg-gray-100 text-gray-800",
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Transaction Classifier</h1>
          <p className="text-slate-600">Automatically categorize your transactions</p>
        </div>

        <div className="mb-6">
          <Button onClick={fetchTransactions} disabled={loading}>
            {loading ? 'Loading...' : 'Refresh Transactions'}
          </Button>
        </div>

        {loading && (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-500">Loading transactions...</p>
            </CardContent>
          </Card>
        )}

        {!loading && transactions.length === 0 && (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-slate-500">No transactions found</p>
            </CardContent>
          </Card>
        )}

        {!loading && transactions.length > 0 && (
          <div className="space-y-4">
            {transactions.map((txn) => (
              <Card key={txn.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-slate-900">{txn.merchant}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[txn.category] || categoryColors['Other']}`}>
                          {txn.category}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-1">{txn.description}</p>
                      <p className="text-xs text-slate-500">{txn.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-slate-900">${txn.amount.toFixed(2)}</p>
                      <p className="text-xs text-slate-500">ID: {txn.id}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="bg-slate-100">
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <p className="text-slate-600 font-semibold">Total Transactions</p>
                  <p className="text-3xl font-bold text-slate-900">${transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2)}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
