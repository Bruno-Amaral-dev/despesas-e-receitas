import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import AddTransaction from './components/AddTransaction'
import TransactionList from './components/TransactionList'
import Charts from './components/Charts'
import Calendar from './components/Calendar'

function App() {
  const [transactions, setTransactions] = useState([])
  const [balance, setBalance] = useState(0)
  const [moneyLimit, setMoneyLimit] = useState(null)

  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions')
    const savedLimit = localStorage.getItem('moneyLimit')
    
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions))
    }
    
    if (savedLimit) {
      setMoneyLimit(parseFloat(savedLimit))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions))
    
    const total = transactions.reduce((acc, transaction) => {
      return transaction.type === 'receita' 
        ? acc + transaction.amount 
        : acc - transaction.amount
    }, 0)
    setBalance(total)
  }, [transactions])

  const addTransaction = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }])
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const setLimit = (limit) => {
    const value = limit ? parseFloat(limit) : null
    setMoneyLimit(value)
    if (value) {
      localStorage.setItem('moneyLimit', value.toString())
    } else {
      localStorage.removeItem('moneyLimit')
    }
  }

  return (
    <div className="app">
      <Header balance={balance} moneyLimit={moneyLimit} setLimit={setLimit} />
      <div className="container">
        <AddTransaction onAddTransaction={addTransaction} />
        <TransactionList 
          transactions={transactions} 
          onDeleteTransaction={deleteTransaction} 
        />
        <Calendar transactions={transactions} />
        <Charts transactions={transactions} />
      </div>
    </div>
  )
}

export default App
