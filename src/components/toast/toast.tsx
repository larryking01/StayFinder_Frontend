import styles from './toast.module.scss'
import { useEffect } from 'react'
import { X, Check, Info, Ban } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/useStore'
import { clearToast } from '../../store/features/toastSlice/toast.slice'
import { getToastTitle, getToastType, getToastDescription } from '../../store/features/toastSlice/toast.selectors'









const Toast = () => {

    const dispatch = useAppDispatch()
    const type = useAppSelector( getToastType )
    const title = useAppSelector( getToastTitle )
    const description = useAppSelector( getToastDescription)



    // clear toast after 7 seconds and cleanup after unmount.
    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            dispatch(clearToast())
        }, 7000)

        return () => {
            window.clearTimeout( timeoutId )
        }

    }, [dispatch, type, title, description ])





    return (
        <main className={ `${ styles.toast } ${ styles[`toast--${ type }`]} `}>
            <section className={styles.toast__contentContainer}>
                <div className={ `${ styles.toast__iconWrapper } ${ styles[`toast__iconWrapper--${ type }`]}`}>
                    { type === "success" ? 
                      <Check color="white" /> : type === 'info' ?
                      <Info color="white" /> : <Ban color="white" /> }
                </div>

                <div className={ styles.toast__content }>
                    <h3>{ title }</h3>
                    <p>{ description }</p>
                </div>
            </section>


            <section>
                <div className={ styles.toast__closeWrapper } onClick={() => dispatch(clearToast())}>
                    <X />
                </div>
            </section>
        </main>
    )
}




export default Toast