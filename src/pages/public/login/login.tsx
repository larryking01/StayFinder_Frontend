import styles from './login.module.scss'
import { NavLink, useLocation, useNavigate } from 'react-router';
import { useAppSelector, useAppDispatch } from '../../../hooks/useStore';
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors';
import { loginUser } from '../../../store/features/userSlice/user.thunks';
import { selectIsAuthenticating } from '../../../store/features/userSlice/user.selectors';
import { useState } from 'react'
import LoadingSpinner from '../../../components/loadingSpinner/loadingSpinner';
import { showToast } from '../../../store/features/toastSlice/toast.slice';











const Login = () => {


    const dispatch = useAppDispatch()
    const location = useLocation()
    const navigate = useNavigate()
    const appName = useAppSelector( selectAppName )
    const isAuthenticating = useAppSelector( selectIsAuthenticating )
    const [ email, setEmail ] = useState('')
    const [ password, setPassword ] = useState('')



    const handleLogin = async (e: React.SubmitEvent) => {
        try {
            e.preventDefault()
            const from = location.state?.from
            await dispatch(loginUser({ email, password })).unwrap()

            if(from) {
                navigate(`${ from.pathname }${ from.search }${ from.hash }`, { replace: true })
            }
            else {
                navigate("/")
            }
        }
        catch(error) {
            dispatch(showToast({
                type: 'error',
                title: 'Login Failed',
                description: "Hmm, we couldn't sign you in. We couldn't verify your email and password. Please check your details and try again."
            }))
        }
    }

    
    return (
        <main className={ styles.login }>
            <section className={ styles.login__intro }>
                <NavLink to="/" className="nav-link-default">
                    <h3>{ appName }</h3>
                </NavLink>
                <p>Login to your account</p>
            </section>

            
            <section className={ styles.login__loginForm }>
                <form onSubmit={ handleLogin }>
                    <div className={ styles.inputContainer }>
                        <input id="email" name="email" type="email" placeholder='E-mail' required onChange={(e) => setEmail(e.target.value)} value={ email } />
                    </div>

                    <div className={ styles.inputContainer }>
                        <input id="password" name="password" type="password" placeholder='Password' required onChange={(e) => setPassword(e.target.value)} value={ password } />
                    </div>

                    <div className={ styles.inputContainer }>
                        <button type="submit" disabled={ isAuthenticating }>
                            {
                                isAuthenticating ?
                                    <LoadingSpinner />
                                    :
                                    <p>Login</p>
                            }
                        </button>
                    </div>
                </form>
            </section>


            <section className={ styles.login__registerRedirect }>
                <p>Don't have an account?</p>
                <NavLink to="register" className="nav-link-default">
                    <p className="nav-link-default">Register</p>
                </NavLink>
            </section>


            {/* <section className={ styles.login__OrDividerContainer }>
                <p>OR</p>
            </section> */}


            {/* <section className={ styles.login__googleLoginContainer }>
                <button type="submit">
                    <FcGoogle size={ 27 } />                   
                    Login with google
                </button>
            </section> */}


        </main>
    )
}



export default Login