type NavBrandProps = {
  name: string
  title: string
}

function NavBrand({ name, title }: NavBrandProps) {
  return (
    <div className="nav-brand">
      <span className="nav-brand__name">{name}</span>
      <span className="nav-brand__title">{title}</span>
    </div>
  )
}

export default NavBrand
