import { Routes, Route } from 'react-router';
import Login from './views/Login';
import Register from './views/Register';

const App = () => {
   return (
      <>
         <Routes>
            {<Route path="/" element={<Login />} />}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
         </Routes>
      </>
   );
};

export default App;
