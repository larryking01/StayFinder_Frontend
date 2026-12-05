import styles from './support.module.scss'
import { Link } from 'react-router'
import { Search, ChevronRight } from 'lucide-react'
import { supportItems } from '../../../data/supportItems'










const Support = () => {


    
    return (
        <main className={ styles.support }>
            <section className={ styles.support__intro }>
                <h3>Help Centre</h3>
                <p>Hi, Traveller</p>
            </section>


            <section>
                <form className={ styles.support__searchSupport }>
                    <div className={ styles.inputWrapper }>
                        <input id="inquiry" name="inquiry" type="text" placeholder="How can we help?" />
                        <Search size={ 22 } className={ styles.icon }/>
                    </div>
                    <button type="submit">Search</button>
                </form>
            </section>


            <section className={ styles.support__supportArticles }>
                <h3>Explore help articles</h3>
                <div className={ styles.supportsGrid }>
                    {
                        supportItems.map(item => {
                            const Icon = item.icon
                            const articlePath = `/support/${ item.articleSlug }`

                            return (
                                <Link
                                    to={ articlePath }
                                    className={ styles.supportItem }
                                    key={ item.name }
                                    aria-label={ `Open help article: ${ item.name }` }
                                >
                                    <div className={ styles.supportNameAndIcon }>
                                        <Icon className={ styles.icon } size={ 22 }/>
                                        <p>{ item.name }</p>
                                    </div>
                                    <ChevronRight size={ 25 } aria-hidden />
                                </Link>
                            )
                        })
                    }
                </div>
            </section>
        </main>
    )
}



export default Support