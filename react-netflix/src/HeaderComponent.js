  export function HeaderComponent() {
        return (
          <header className="p-3 d-flex justify-content-between">
            <div className="brand-title">NETFLIX</div>

            <div className="input-group">
              <div className="dropdown me-3">
                <button className="btn btn-dark dropdown-toggle" type="button">
                  <i className="bi bi-globe">Language</i> 
                </button>
              </div>

              <div>
                <button className="btn btn-danger">Signin</button>
              </div>
            </div>
          </header>
        );
      }