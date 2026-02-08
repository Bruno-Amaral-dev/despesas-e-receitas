import React, { useMemo } from 'react'
import { Pie, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

const Charts = ({ transactions }) => {
  const categoryData = useMemo(() => {
    const categories = {}
    
    transactions.forEach(transaction => {
      if (!categories[transaction.category]) {
        categories[transaction.category] = { despesa: 0, receita: 0 }
      }
      
      if (transaction.type === 'despesa') {
        categories[transaction.category].despesa += transaction.amount
      } else {
        categories[transaction.category].receita += transaction.amount
      }
    })

    return categories
  }, [transactions])

  const pieChartData = useMemo(() => {
    const expensesByCategory = {}
    
    transactions
      .filter(t => t.type === 'despesa')
      .forEach(transaction => {
        expensesByCategory[transaction.category] = 
          (expensesByCategory[transaction.category] || 0) + transaction.amount
      })

    return {
      labels: Object.keys(expensesByCategory),
      datasets: [
        {
          data: Object.values(expensesByCategory),
          backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0',
            '#9966FF',
            '#FF9F40',
            '#FF6384'
          ],
          borderWidth: 1
        }
      ]
    }
  }, [transactions])

  const incomePieChartData = useMemo(() => {
    const incomeByCategory = {}
    
    transactions
      .filter(t => t.type === 'receita')
      .forEach(transaction => {
        incomeByCategory[transaction.category] = 
          (incomeByCategory[transaction.category] || 0) + transaction.amount
      })

    return {
      labels: Object.keys(incomeByCategory),
      datasets: [
        {
          data: Object.values(incomeByCategory),
          backgroundColor: [
            '#10b981',
            '#3b82f6',
            '#8b5cf6',
            '#ec4899',
            '#f59e0b',
            '#14b8a6',
            '#10b981'
          ],
          borderWidth: 1
        }
      ]
    }
  }, [transactions])

  const barChartData = useMemo(() => {
    return {
      labels: Object.keys(categoryData),
      datasets: [
        {
          label: 'Despesas',
          data: Object.values(categoryData).map(cat => cat.despesa),
          backgroundColor: '#FF6384'
        },
        {
          label: 'Receitas',
          data: Object.values(categoryData).map(cat => cat.receita),
          backgroundColor: '#36A2EB'
        }
      ]
    }
  }, [categoryData])

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Análise de Despesas e Receitas'
      }
    }
  }

  if (transactions.length === 0) {
    return (
      <div className="charts">
        <h3>Gráficos</h3>
        <p>Adicione transações para visualizar os gráficos</p>
      </div>
    )
  }

  return (
    <div className="charts">
      <h3>Visualização de Dados</h3>
      <p>Analise suas finanças com gráficos interativos</p>
      
      <div className="chart-container">
        <h4>Despesas por Categoria</h4>
        <Pie data={pieChartData} options={chartOptions} />
      </div>

      <div className="chart-container">
        <h4>Receitas por Categoria</h4>
        <Pie data={incomePieChartData} options={chartOptions} />
      </div>

      <div className="chart-container">
        <h4>Receitas vs Despesas por Categoria</h4>
        <Bar data={barChartData} options={chartOptions} />
      </div>
    </div>
  )
}

export default Charts
