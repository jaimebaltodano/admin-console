type HeaderProps = { title?: string }

function Header({ title = 'My React App' }: HeaderProps) {
  return (
    <header className="border-b border-border py-6">
      <h1 className="m-0 text-3xl font-medium text-text">{title}</h1>
    </header>
  )
}

export default Header
