import { useState } from "react";

export default function Auth() {

  const [mode, setMode] = useState('signup'); // 'signup' or 'login'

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
              <input type="email" className="form-input" id="email" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input type="password" className="form-input" id="password" />
            </div>

            <button type="submit" className="btn btn-primary btn-large">
              {mode === 'signup' ? 'Sign Up' : 'Log In'}</button>
          </form>

          <div className="auth-switch">
            {mode === 'signup' ? (
              <p>Already have an account? <span className="auth-link" >Log in</span></p>
            ) : (
              <p>Don't have an account? <span className="auth-link" >Sign up</span></p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}