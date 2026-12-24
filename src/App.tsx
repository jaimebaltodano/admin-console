import { useState } from 'react'
import Header from './components/Header'

const ticks =
  "relative w-full before:absolute"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <section className="flex grow flex-col place-content-center place-items-center">
        <button
          type="button"
          className="mb-6 inline-flex rounded-[5px] border-2 border-transparent bg-accent-bg px-2.5 py-[5px] font-mono text-base text-accent"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className={ticks}></div>

      <div className={ticks}></div>
      <section className="h-22 border-t border-border"></section>
    </>
  )
}

export default App
