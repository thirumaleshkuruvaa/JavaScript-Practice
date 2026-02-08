 
   export  function RegisterComponent() {
        return (
          <div className="register-box">
            <p>
              Ready to watch? enter your email to create restart your
              membership.
            </p>

            <div className="input-group input-group-lg">
              <input
                type="email"
                placeholder="Your email"
                className="form-control"
              />
              <button className="btn btn-danger">
                Get Started <span className="bi bi-chevron-right"></span>
              </button>
            </div>
          </div>
        );
      }