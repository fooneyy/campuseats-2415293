
import { useParams } from 'react-router'
import MenuList from '../components/MenuList.jsx'

function VendorPage({ vendors }) {
  const { id } = useParams()

  const vendor = vendors.find((v) => v.id === id)

  if (!vendor) {
    return <p className="muted">Vendor not found.</p>
  }

  return (
    <section>
      <h2 className="section-title">
        Menu: {vendor.name}
      </h2>

      <MenuList items={vendor.menu} />
    </section>
  )
}

export default VendorPage
