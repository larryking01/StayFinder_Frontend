import styles from './trendingDestinationCard.module.scss'
import { useNavigate } from 'react-router'
import type { TrendingDestinationProps } from '../../types/trending.destination.type'










const TrendingDestinationCard = ({ location }: TrendingDestinationProps) => {

    const navigate = useNavigate()


    const navigateToSearchResults = () => {
        navigate(`/searchResults/${ location.destination }`)
    }



    return (
        <main className={ styles.destinationItem } onClick={ navigateToSearchResults }>
            <img src={ location.image } className={ styles.destinationImage }/>

            <div className={ styles.destinationTarget }>
                <p>{ location.destination }</p>
                <img src={ location.flag } className={ styles.destinationFlag }/>
            </div>
        </main>
    )
}



export default TrendingDestinationCard