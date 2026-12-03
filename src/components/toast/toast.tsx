import styles from './toast.module.scss'
import { useEffect } from 'react'
import { X, Check } from 'lucide-react'
import { useAppDispatch } from '../../hooks/useStore'
import { clearToast } from '../../store/features/toastSlice/toast.slice'










const Toast = () => {

    const dispatch = useAppDispatch()
    let type = "success"



    // useEffect(() => {

    //     return () => {
    //         dispatch(clearToast())
    //     }
    // }, [ ])





    return (
        <main className={ `${ styles.toast } ${ styles[`toast--${ type }`]} `}>
            <section className={ `${ styles.toast__iconWrapper } ${ styles[`toast__iconWrapper--${ type }`]}`}>
                <Check />
            </section>

            <section className={ styles.toast__content }>
                <h3>Success</h3>
                <p>You can access all the files in this folder.</p>
            </section>

            <section className={ styles.toast__closeWrapper } onClick={() => dispatch(clearToast())}>
                <X />
            </section>
        </main>
    )
}




export default Toast