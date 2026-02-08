# 💰 Calculadora de Despesas

Uma aplicação React completa para gerenciamento financeiro pessoal com visualização de dados em tempo real.

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado
- Yarn ou npm

### Instalação
```bash
# Clonar o repositório
git clone <url-do-repositorio>
cd depesas

# Instalar dependências
yarn install

# Iniciar servidor de desenvolvimento
yarn dev
```

### Acesso
Abra seu navegador e acesse: `http://localhost:5173`

---

## 📋 Funcionalidades

### ✅ Gerenciamento Financeiro
- **CRUD Completo**: Adicionar, visualizar e deletar transações
- **Categorização**: Despesas e receitas organizadas por tipo
- **Saldo Automático**: Cálculo em tempo real do saldo atual
- **Limite Opcional**: Definir meta de gastos com alertas visuais

### ✅ Sistema de Datas
- **Planejamento**: Agendar transações futuras
- **Calendário Visual**: Visão mensal das finanças
- **Ordenação Cronológica**: Transações ordenadas automaticamente
- **Formatação PT-BR**: Datas exibidas como "30 de dezembro de 2024"

### ✅ Visualização de Dados
- **3 Gráficos Interativos**:
  - 📊 Pizza: Despesas por categoria
  - 📊 Pizza: Receitas por categoria  
  - 📊 Barras: Comparativo receitas vs despesas
- **Atualização em Tempo Real**: Gráficos atualizam automaticamente
- **Layout Responsivo**: Funciona em mobile e desktop

---

## 🏗️ Estrutura do Projeto

```
c:\depesas\
├── package.json          # Dependências e scripts
├── vite.config.js        # Configuração do Vite
├── index.html           # Página principal
├── main.jsx             # Ponto de entrada React
├── App.jsx              # Componente principal
├── styles.css           # Estilos globais
├── README.md            # Este arquivo
└── components/
    ├── Header.jsx       # Cabeçalho com saldo e limite
    ├── AddTransaction.jsx # Formulário de transações
    ├── TransactionList.jsx # Lista de histórico
    ├── Charts.jsx       # Gráficos interativos
    └── Calendar.jsx     # Calendário visual (100% código puro!)
```

---

## 📦 Dependências

### Dependências Principais
- **react@^19.2.4** - Biblioteca principal UI
- **react-dom@^19.2.4** - Renderização no DOM
- **chart.js@^4.5.1** - Biblioteca de gráficos
- **react-chartjs-2@^5.3.1** - Wrapper React para Chart.js

### Dependências de Desenvolvimento
- **vite@^7.3.1** - Build tool e dev server
- **@vitejs/plugin-react@^5.1.3** - Plugin React para Vite

---

## 🎨 Tecnologias Utilizadas

### React Hooks
- **useState** - Gerenciamento de estado local
- **useEffect** - Side effects e persistência no localStorage
- **useMemo** - Otimização de cálculos complexos

### CSS Avançado
- **Grid Layout** - Estrutura responsiva
- **Flexbox** - Alinhamento de componentes
- **CSS Variables** - Sistema de cores
- **Media Queries** - Responsividade

### APIs Nativas
- **LocalStorage API** - Persistência de dados
- **Date API** - Manipulação de datas
- **Chart.js API** - Configuração de gráficos

---

## 💡 Como Usar

### 1. Adicionar Transações
1. Preencha o formulário "Adicionar Transação"
2. Escolha o tipo (Despesa/Receita)
3. Selecione a categoria adequada
4. Defina a descrição e valor
5. Escolha a data (opcional - padrão: hoje)
6. Clique em "Adicionar Transação"

### 2. Visualizar Saldo e Limite
- **Saldo**: Exibido no cabeçalho em tempo real
- **Limite**: Clique em "Definir Limite de Dinheiro" (opcional)
- **Progresso**: Barra visual mostra % do limite utilizado
- **Cores**: Verde (positivo), Vermelho (negativo), Amarelo (alerta)

### 3. Analisar com Gráficos
- **Gráficos de Pizza**: Visualize distribuição por categoria
- **Gráfico de Barras**: Compare receitas vs despesas
- **Cores Diferentes**: Despesas (tons quentes), Receitas (tons frios)

### 4. Planejar com Calendário
- **Navegação**: Use ‹ › para mudar o mês
- **Dias Destacados**: Azul para dias com transações
- **Saldo Diário**: Valor do dia com cor indicativa
- **Contador**: Quantidade de transações por dia

---

## 🔧 Desenvolvimento

### Scripts Disponíveis
```json
{
  "scripts": {
    "dev": "vite",           # Iniciar servidor dev
    "build": "vite build",    # Build para produção
    "preview": "vite preview"  # Preview do build
  }
}
```

### Build para Produção
```bash
yarn build
# Arquivos gerados em dist/
```

---

## 🎯 Destaques Técnicos

### Calendário 100% Customizado
- **Sem bibliotecas externas** - JavaScript puro
- **Performance otimizada** - useMemo para cálculos
- **Lógica específica** - Adaptada para finanças

### Persistência Automática
- **LocalStorage** - Dados salvos automaticamente
- **Sem backend** - Tudo funciona no navegador
- **Recuperação** - Dados restaurados ao recarregar

### Design Responsivo
- **Mobile-first** - Funciona perfeitamente no celular
- **Breakpoints** - Adaptável para tablets e desktops
- **Touch-friendly** - Botões e interações otimizadas

---

## 📱 Compatibilidade

### Navegadores Suportados
- ✅ Chrome (últimas versões)
- ✅ Firefox (últimas versões)
- ✅ Safari (últimas versões)
- ✅ Edge (últimas versões)

### Dispositivos
- ✅ Smartphones (iOS/Android)
- ✅ Tablets
- ✅ Desktops
- ✅ Laptops

---

## 🤝 Contribuição

### Como Contribuir
1. Fork o repositório
2. Crie uma branch para sua feature
3. Faça commit das mudanças
4. Abra um Pull Request

### Issues
- Reporte bugs através de issues
- Sugira melhorias e novas features
- Documente bem o problema encontrado

---

## 📄 Licença

MIT License - Livre para uso pessoal e comercial

---

## 👨‍💻 Autor

Desenvolvido com React, Vite e Chart.js
Interface moderna e responsiva para controle financeiro pessoal

---

**🎉 Projeto 100% funcional e pronto para uso!**
