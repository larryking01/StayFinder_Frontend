import styles from './register.module.scss'
import { NavLink } from 'react-router';
import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../../hooks/useStore';
import { selectAppName } from '../../../store/features/hotelSlice/hotel.selectors';
import { registerUser } from '../../../store/features/userSlice/user.thunks';
import { selectIsAuthenticating } from '../../../store/features/userSlice/user.selectors';
import type { CreateUserPayload } from '../../../types/user.type';
import LoadingSpinner from '../../../components/loadingSpinner/loadingSpinner';
import { showToast } from '../../../store/features/toastSlice/toast.slice';















const Register = () => {


    const dispatch = useAppDispatch()
    const appName = useAppSelector( selectAppName )
    const isAuthenticating = useAppSelector( selectIsAuthenticating )
    const [ firstName, setFirstName ] = useState<string>('')
    const [ lastName, setLastName ] = useState<string>('')
    const [ email, setEmail ] = useState<string>('')
    const [ password, setPassword ] = useState<string>('')
    const [ confirmPassword, setConfirmPassword ] = useState<string>('')



    const handleRegister = async (e: React.SubmitEvent ) => {
        try {
            e.preventDefault()

            const user: CreateUserPayload = {
                firstName,
                lastName,
                email,
                password
            }

            await dispatch(registerUser(user)).unwrap()
        }
        catch( error ) {
            dispatch(showToast({
                type: 'error',
                title: 'Registration Failed',
                description: "Hmm, we couldn't create your account. Please check your details and try again."
            }))
        }

    }


    
    return (
        <main className={ styles.register }>
            <section className={ styles.register__intro }>
                <NavLink to="/" className="nav-link-default">
                    <h3>{ appName }</h3>
                </NavLink>
                <p>Create your free account</p>
            </section>

            
            <section className={ styles.register__registerForm }>
                <form onSubmit={ handleRegister }>
                    <div className={ styles.nameContainer }>
                        <div className={ styles.inputContainer }>
                            <input id="firstName" name="firstName" type="text" placeholder='First name' required onChange={(e) => setFirstName(e.target.value)} value={ firstName } />
                        </div>

                        <div className={ styles.inputContainer }>
                            <input id="lastName" name="lastName" type="text" placeholder='Last name' required onChange={(e) => setLastName(e.target.value)} value={ lastName } />
                        </div>
                    </div>

                    <div className={ styles.inputContainer }>
                        <input id="email" name="email" type="email" placeholder='E-mail' required onChange={(e) => setEmail(e.target.value)} value={ email } />
                    </div>

                    <div className={ styles.inputContainer }>
                        <input id="password" name="password" type="password" placeholder='Password' required onChange={(e) => setPassword(e.target.value)} value={ password } />
                    </div>

                    <div className={ styles.inputContainer }>
                        <input id="confirmPassword" name="confirmPassword" type="password" placeholder='Confirm password' required onChange={(e) => setConfirmPassword(e.target.value)} value={ confirmPassword } />
                    </div>

                    <div className={ styles.inputContainer }>
                        <button type="submit" disabled={ isAuthenticating }>
                            {
                                isAuthenticating ?
                                    <LoadingSpinner />
                                    :
                                    <p>Register</p>
                            }
                        </button>
                    </div>
                </form>
            </section>


            <section className={ styles.register__loginRedirect }>
                <p>Have an account?</p>
                <NavLink to="/accounts" className="nav-link-default">
                    <p className="nav-link-default">Login</p>
                </NavLink>
            </section>


            {/* <section className={ styles.register__OrDividerContainer }>
                <p>OR</p>
            </section> */}


            {/* <section className={ styles.register__googleLoginContainer }>
                <button type="submit">
                    <FcGoogle size={ 24 } />                   
                    <p>Join with google </p>
                </button>
            </section> */}
        </main>
    )
}



export default Register