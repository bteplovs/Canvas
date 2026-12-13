import { Routes, Route } from 'react-router';
import { Register } from './views/Register';
import { Login } from './views/Login';

const App = () => {
   return (
     <>
       <div className='flex min-h-screen w-full items-center justify-center'>
         <Routes>
            {<Route path="/" element={<Login />} />}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
         </Routes>
       </div>
      </>
   );
};

export default App;
