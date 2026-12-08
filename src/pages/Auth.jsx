import { useState } from "react";
import { useForm } from "react-hook-form";

export default function Auth() {

  const [mode, setMode] = useState('signup'); // 'signup' or 'login'

  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          <h1 className="page-title">
            {mode === 'signup' ? 'Sign Up' : 'Log In'}
          </h1>
          <form action="" className="auth-form">
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <input type="email" className="form-input" id="email" {...register("email", { required: "Email is required" })} />
              {errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input type="password" className="form-input" id="password" 
              {...register("password", { required: "Password is required", 
              minLength: { value: 6, message: "Password must be at least 6 characters" }, 
              maxLength: { value: 20, message: "Password must be at most 20 characters" } })} />
              {errors.password && <p className="form-error">{errors.password.message}</p>}
            </div>

            <button type="submit" className="btn btn-primary btn-large">
              {mode === 'signup' ? 'Sign Up' : 'Log In'}</button>
          </form>

          <div className="auth-switch">
            {mode === 'signup' ? (
              <p>Already have an account? <span className="auth-link" onClick={() => setMode('login')}>Log in</span></p>
            ) : (
              <p>Don't have an account? <span className="auth-link" onClick={() => setMode('signup')}>Sign up</span></p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}