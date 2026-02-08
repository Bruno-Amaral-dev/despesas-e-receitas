import React, { useState } from 'react'

const AddTransaction = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('despesa')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  const categories = {
    despesa: ['Alimentação', 'Transporte', 'Moradia', 'Saúde', 'Educação', 'Lazer', 'Outros'],
    receita: ['Salário', 'Freelancer', 'Investimentos', 'Outros']
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!description || !amount || !category) {
      alert('Por favor, preencha todos os campos')
      return
    }

    onAddTransaction({
      description,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date(date + 'T00:00:00').toISOString()
    })

    setDescription('')
    setAmount('')
    setCategory('')
    setDate(new Date().toISOString().split('T')[0])
  }

  return (
    <div className="add-transaction">
      <h3>Adicionar Transação</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Tipo:</label>
          <select value={type} onChange={(e) => {
            setType(e.target.value)
            setCategory('')
          }}>
            <option value="despesa">Despesa</option>
            <option value="receita">Receita</option>
          </select>
        </div>

        <div className="form-group">
          <label>Categoria:</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Selecione...</option>
            {categories[type].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Descrição:</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Supermercado"
          />
        </div>

        <div className="form-group">
          <label>Valor (R$):</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
          />
        </div>

        <div className="form-group">
          <label>Data:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button type="submit" className="btn">
          Adicionar Transação
        </button>
      </form>
    </div>
  )
}

export default AddTransaction
