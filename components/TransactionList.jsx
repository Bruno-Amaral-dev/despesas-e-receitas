import React from 'react'

const TransactionList = ({ transactions, onDeleteTransaction }) => {
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  )

  return (
    <div className="transaction-list">
      <h3>Histórico de Transações</h3>
      {transactions.length === 0 ? (
        <p>Nenhuma transação registrada</p>
      ) : (
        <ul>
          {sortedTransactions.map(transaction => (
            <li key={transaction.id} className={`transaction-item ${transaction.type}`}>
              <div className="transaction-info">
                <span className="description">{transaction.description}</span>
                <span className="category">{transaction.category}</span>
                <span className="date">
                  {new Date(transaction.date).toLocaleDateString('pt-BR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <div className="transaction-amount">
                {transaction.type === 'receita' ? '+' : '-'}
                R$ {transaction.amount.toFixed(2)}
                <button 
                  onClick={() => onDeleteTransaction(transaction.id)}
                  className="delete-btn"
                >
                  ×
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TransactionList
