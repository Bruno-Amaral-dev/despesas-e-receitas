import React, { useState, useMemo } from 'react'

const Calendar = ({ transactions }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  
  const transactionsByDate = useMemo(() => {
    const grouped = {}
    transactions.forEach(transaction => {
      const date = new Date(transaction.date).toDateString()
      if (!grouped[date]) {
        grouped[date] = []
      }
      grouped[date].push(transaction)
    })
    return grouped
  }, [transactions])

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    return days
  }

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev)
      if (direction === 'prev') {
        newMonth.setMonth(newMonth.getMonth() - 1)
      } else {
        newMonth.setMonth(newMonth.getMonth() + 1)
      }
      return newMonth
    })
  }

  const getDayTransactions = (day) => {
    if (!day) return []
    return transactionsByDate[day.toDateString()] || []
  }

  const getDayBalance = (day) => {
    const dayTransactions = getDayTransactions(day)
    return dayTransactions.reduce((balance, transaction) => {
      return transaction.type === 'receita' 
        ? balance + transaction.amount 
        : balance - transaction.amount
    }, 0)
  }

  const days = getDaysInMonth(currentMonth)
  const monthYear = currentMonth.toLocaleDateString('pt-BR', { 
    month: 'long', 
    year: 'numeric' 
  })

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button onClick={() => navigateMonth('prev')} className="nav-btn">
          ‹
        </button>
        <h3>{monthYear.charAt(0).toUpperCase() + monthYear.slice(1)}</h3>
        <button onClick={() => navigateMonth('next')} className="nav-btn">
          ›
        </button>
      </div>

      <div className="calendar-grid">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
          <div key={day} className="day-header">
            {day}
          </div>
        ))}
        
        {days.map((day, index) => {
          const dayTransactions = getDayTransactions(day)
          const dayBalance = getDayBalance(day)
          const hasTransactions = dayTransactions.length > 0

          return (
            <div
              key={index}
              className={`calendar-day ${hasTransactions ? 'has-transactions' : ''}`}
            >
              {day && (
                <>
                  <div className="day-number">{day.getDate()}</div>
                  {hasTransactions && (
                    <div className={`day-balance ${dayBalance >= 0 ? 'positive' : 'negative'}`}>
                      R$ {Math.abs(dayBalance).toFixed(0)}
                    </div>
                  )}
                  {hasTransactions && (
                    <div className="transaction-count">
                      {dayTransactions.length} transação{dayTransactions.length > 1 ? 'ões' : ''}
                    </div>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Calendar
