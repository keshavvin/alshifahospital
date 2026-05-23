import PageHeader from '../components/PageHeader'
import Doctors from '../components/Doctors'

const DoctorsPage = () => {
  return (
    <>
      <PageHeader
        title="Our Doctors"
        subtitle="Meet our team of expert consultants dedicated to your wellbeing"
        breadcrumbs={[{ label: 'Doctors' }]}
      />
      <Doctors />
    </>
  )
}

export default DoctorsPage
