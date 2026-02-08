import React, { useState } from 'react'

const Header = ({ balance, moneyLimit, setLimit }) => {
  const [showLimitInput, setShowLimitInput] = useState(false)
  const [tempLimit, setTempLimit] = useState('')

  const balanceClass = balance >= 0 ? 'positive' : 'negative'
  
  const remaining = moneyLimit ? moneyLimit + balance : null
  const percentageUsed = moneyLimit ? ((moneyLimit - remaining) / moneyLimit * 100) : null
  
  const limitStatus = remaining !== null ? (
    remaining >= 0 ? 'positive' : 'negative'
  ) : ''

  const handleSetLimit = () => {
    setLimit(tempLimit)
    setTempLimit('')
    setShowLimitInput(false)
  }

  const handleRemoveLimit = () => {
    setLimit(null)
    setTempLimit('')
    setShowLimitInput(false)
  }

  return (
    <header className="header">
      <h1>Calculadora de Despesas</h1>
      
      <div className={`balance ${balanceClass}`}>
        <h2>Saldo: R$ {balance.toFixed(2)}</h2>
      </div>

      {moneyLimit && (
        <div className={`limit-info ${limitStatus}`}>
          <div className="limit-details">
            <p>Limite: R$ {moneyLimit.toFixed(2)}</p>
            <p>Restante: R$ {remaining.toFixed(2)}</p>
            {percentageUsed !== null && (
              <div className="progress-bar">
                <div 
                  className={`progress-fill ${percentageUsed > 100 ? 'danger' : percentageUsed > 80 ? 'warning' : 'safe'}`}
                  style={{ width: `${Math.min(percentageUsed, 100)}%` }}
                />
                <span>{percentageUsed.toFixed(1)}% usado</span>
              </div>
            )}
          </div>
          <button onClick={handleRemoveLimit} className="remove-limit-btn">
            Remover Limite
          </button>
        </div>
      )}

      {!moneyLimit && (
        <div className="limit-section">
          {!showLimitInput ? (
            <button 
              onClick={() => setShowLimitInput(true)}
              className="add-limit-btn"
            >
              Definir Limite de Dinheiro
            </button>
          ) : (
            <div className="limit-input-form">
              <input
                type="number"
                step="0.01"
                value={tempLimit}
                onChange={(e) => setTempLimit(e.target.value)}
                placeholder="Digite seu limite (R$)"
                className="limit-input"
              />
              <div className="limit-buttons">
                <button onClick={handleSetLimit} className="confirm-btn">
                  Confirmar
                </button>
                <button onClick={() => {
                  setShowLimitInput(false)
                  setTempLimit('')
                }} className="cancel-btn">
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

export default Header
