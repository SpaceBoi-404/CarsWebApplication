import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { Link } from 'react-router';
import { register } from '../services/authService';

export default function RegisterPage() {
    // const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleUserNameChange(event: ChangeEvent<HTMLInputElement>) {
        setUserName(event.target.value);
    }
    function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
        setEmail(event.target.value);
    }
    function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
        setPassword(event.target.value);
    }

    async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            setIsSubmitting(true);
            setError(null);
            const msg = await register({ userName, email, password });
            setUserName(''); setEmail(''); setPassword('');
            setMessage(msg);
        } catch (caughtError) {
            if (caughtError instanceof Error) {
                setError(caughtError.message);
            } else {
                setError('Wystąpił nieoczekiwany błąd podczas rejestracji.');
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section className="auth-page d-flex justify-content-center align-items-center">
            <div className="auth-card card p-4">
                <h1>Rejestracja</h1>

                {message && <div className="alert alert-success" role="status">{message}</div>}
                {error && <div className="alert alert-danger" role="alert">{error}</div>}

                <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                    <div>
                        <label htmlFor="userName" className="form-label">Nazwa użytkownika</label>
                        <input id="userName" type="text" value={userName}
                            className="form-control"
                            onChange={handleUserNameChange} />
                    </div>
                    <div>
                        <label htmlFor="email" className="form-label">E-mail</label>
                        <input id="email" type="email" value={email}
                            className="form-control"
                            onChange={handleEmailChange} />
                    </div>
                    <div>
                        <label htmlFor="password" className="form-label">Hasło</label>
                        <input id="password" type="password" value={password}
                            className="form-control"
                            onChange={handlePasswordChange} />
                    </div>

                    <button type="submit" className="btn btn-primary w-100 mt-2" disabled={isSubmitting}>
                        {isSubmitting ? 'Rejestrowanie...' : 'Zarejestruj'}
                    </button>
                </form>

                <div className="d-flex flex-column gap-2 mt-4 text-center">
                    <span>
                        Masz już konto?{' '}
                        <Link to="/login">Zaloguj się</Link>
                    </span>
                </div>
            </div>
        </section>
    );
}   