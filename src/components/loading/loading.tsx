import styles from './loading.module.scss'
import type { LoadingProp } from '../../types/componentProps/loading.props'













const Loading = ({ description = "Just a moment! We're getting things ready for you..." }: LoadingProp) => {


    
    return (
        <main className={ styles.loading }>
            <article className={ styles.loading__modal }>
                <section className={ styles.loading__pulseDivsContainer }>
                        <div className={ styles['pulseDiv--blue'] }></div>

                        <div className={ styles['pulseDiv--red'] }></div>

                        <div className={ styles['pulseDiv--green'] }></div>

                        <div className={ styles['pulseDiv--yellow'] }></div>
                </section>

                <section className={ styles.loading__description }>
                    <p>{ description }</p>
                </section>
            </article>
        </main>
    )
}



export default Loading
