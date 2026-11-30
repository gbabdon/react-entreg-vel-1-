import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

function App() {
  const tecnologias = ['HTML', 'CSS', 'JavaScript', 'React']

  return (
    <>
      <Header />

      <main>
        <h2>Meu primeiro projeto</h2>
        <p>Estou aprendendo a usar React e criar componentes.</p>

        <Card titulo="HTML" descricao="Usado para criar a estrutura das páginas." />
        <Card titulo="CSS" descricao="Usado para estilizar as páginas." />
        <Card titulo="React" descricao="Usado para criar interfaces com componentes." />

        <h2>Tecnologias que estou estudando</h2>
        <Lista itens={tecnologias} />
      </main>

      <Footer />
    </>
  )
}

export default App