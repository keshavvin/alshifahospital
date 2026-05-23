import PageHeader from '../components/PageHeader'
import Specialities from '../components/Specialities'

const SpecialitiesPage = () => {
  return (
    <>
      <PageHeader
        title="Our Specialities"
        subtitle="22+ specialised departments providing world-class medical care"
        breadcrumbs={[{ label: 'Specialities' }]}
      />
      <Specialities />
    </>
  )
}

export default SpecialitiesPage
