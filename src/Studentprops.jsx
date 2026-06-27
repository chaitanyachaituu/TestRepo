import PropTypes from 'prop-types'
function Studentprops(props){

    return(
    <div className="student">
        <p> Name:{props.name}</p>
        <p>Age:{props.age}</p>
        <p>isStudent:{props.isstudent ? "yes" :"no"}</p>
    </div>
    );
}

Studentprops.PropTypes={
name: PropTypes.string,
age: PropTypes.number,
isstudent: PropTypes.bool

}
Studentprops.defaultProps ={

    name:"Guest"
}

export default Studentprops