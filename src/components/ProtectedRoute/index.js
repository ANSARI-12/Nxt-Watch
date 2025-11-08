import {Redirect, Route} from 'react-router-dom'
import Cookies from 'js-cookie'

const ProtectedRoute = props => {
  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken === undefined) {
    return <Redirect to="/login" />
  }
  return <Route {...props} render />
}

export default ProtectedRoute

// const ProtectedRoute = props => {
//   const jwtToken = Cookies.get('jwt_token')
//   return (
//     <Route
//       {...props}
//       render={({location}) =>
//         jwtToken ? (
//           props.children
//         ) : (
//           <Redirect to={{pathname: '/login', state: {from: location}}} />
//         )
//       }
//     />
//   )
// }

// export default ProtectedRoute
