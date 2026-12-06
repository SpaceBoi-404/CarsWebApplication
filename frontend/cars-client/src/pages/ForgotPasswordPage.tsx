import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { Link } from 'react-router';
import { forgotPassword } from '../services/authService';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
        setEmail(event.target.value);
    }

    async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            setIsSubmitting(true);
            setError(null);
            const msg = await forgotPassword(email);
            setMessage(msg);
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError('Wystąpił nieoczekiwany błąd podczas procesu resetowania hasła.');
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section className="auth-page d-flex justify-content-center align-items-center">
            <div className="auth-card card p-4">
                <h1>Resetowanie hasła</h1>
                {error && <div className="alert alert-danger" role="alert">{error}</div>}
                {message 
                    ? (
                        <>
                            <div className="alert alert-success" role="status">{message}</div>
                            <div className="d-flex flex-column gap-2 mt-4 text-center">
                                <span>
                                    <Link to="/login">Powrót do logowania</Link>
                                </span>
                            </div>
                        </>
                    ) : (
                        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                            <div>
                                <label htmlFor="email" className="form-label">E-mail</label>
                                <input id="email" type="email" value={email}
                                    className="form-control"
                                    onChange={handleEmailChange} />
                            </div>
                            <button type="submit" className="btn btn-primary w-100 mt-2" disabled={isSubmitting}>
                                {isSubmitting ? 'Resetowanie hasła...' : 'Resetuj hasło'}
                            </button>
                        </form>
                    )
                }
            </div>
        </section>
    );
}