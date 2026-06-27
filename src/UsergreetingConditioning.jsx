function UsergreetingConditioning(props){

    if (props.isLoggedIn) {
        return (
          <div className="message-container">
            <div className="welcome-message">
              <h1>Welcome, {props.name}!</h1>
            </div>
          </div>
        );
      } else {
        return (
          <div className="message-container">
            <div className="login-prompt">
              <h2>Please log in to continue</h2>
            </div>
          </div>
        );
      }

}

export default UsergreetingConditioning