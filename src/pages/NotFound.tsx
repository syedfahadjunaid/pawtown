import { Link } from 'react-router-dom'
import { SpeciesArt } from '../components/bits'
import { useTitle } from '../hooks'

interface NotFoundProps {
  title?: string
  message?: string
}

export default function NotFound({
  title = 'This page ran off chasing a squirrel',
  message = "We looked under the sofa and behind the fridge, but it isn't here.",
}: NotFoundProps) {
  useTitle('Not found')
  return (
    <div className="page wrap">
      <div className="card pad empty tone-butter">
        <SpeciesArt species="dog" className="empty__art" />
        <h1>{title}</h1>
        <p className="lead">{message}</p>
        <Link className="btn" to="/pets">
          Meet the pets
        </Link>
      </div>
    </div>
  )
}
