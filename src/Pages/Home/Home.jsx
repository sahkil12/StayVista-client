import { Helmet } from 'react-helmet'
import Rooms from '../../components/Home/Rooms'


const Home = () => {
  return (
    <div>
      <Helmet>
        <title>StayVista | Vacation Homes & Condo Rentals</title>
      </Helmet>
      {/* Categories section  */}
      <Categories></Categories>
      {/* Rooms section */}
      <Rooms />
    </div>
  )
}

export default Home
